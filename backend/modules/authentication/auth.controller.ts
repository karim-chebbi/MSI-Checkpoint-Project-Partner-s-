import {Request, Response} from "express";
import unifyHandler from "../../utils/unifiedHandler";
import authService from "./auth.service";
import {createChildLogger} from '../../logger'
import {LoginSchema, UserSignupSchema} from "./dto.schemas";
import userService from "../users/user.service";
import emailService from "../../misc/email/email.service";

class AuthController {
  private readonly logger = createChildLogger('AuthController');

  constructor() {
    this.register = this.register.bind(this);
    this.login = this.login.bind(this);
    this.validateToken = this.validateToken.bind(this);
  }

  async register(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const body = handler.getBodyParams();
    const result = UserSignupSchema.safeParse(body);
    if (!result.success) {
      this.logger.error('Registration failed: Invalid request body', { errors: result.error });
      return handler.sendValidationErrors('Invalid request body', result.error);
    }

    try {
      const userData = result.data;
      this.logger.info('Processing registration request', { email: userData.email });
      const user = await userService.registerUser(userData);

      this.logger.info('Registration successful', { id: user.id, email: user.email });
      await emailService.sendEmail(user.email, 'welcome', {name: user.firstName});

      return handler.sendSuccess({ user: user.data() }, 'Registration successful');
    } catch (error: Error | any) {
      this.logger.error('Registration failed', { error: error.message });
      return handler.sendError(400, error.message);
    }
  }

  async login(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const body = handler.getBodyParams();

    const result = LoginSchema.safeParse(body);
    if (!result.success) {
      this.logger.error('Login failed: Invalid request body', { errors: result.error });
      return handler.sendValidationErrors('Invalid request body', result.error);
    }

    try {
      const { email, password } = result.data;
      this.logger.info('Processing login request', { email });
      const { user, token } = await authService.login(email, password);

      this.logger.info('Login successful', { id: user.id, email: user.email });
      return handler.sendSuccess({ user: user.data(), token }, 'Login successful');
    } catch (error: Error | any) {
      this.logger.error('Login failed', { error: error.message });
      return handler.sendError(401, error.message);
    }
  }

  async validateToken(req: Request, res: Response) {
    const handler = unifyHandler(req, res);
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return handler.sendError(401, 'No token provided');
    }

    try {
      this.logger.info('Validating authentication token');
      const user = await authService.validateToken(token);

      this.logger.info('Token validated successfully', { id: user.id, email: user.email });
      return handler.sendSuccess({ user: user.data() }, 'Token validated successfully');
    } catch (error: Error | any) {
      this.logger.error('Token validation failed', { error: error.message });
      return handler.sendError(401, error.message);
    }
  }
}

const controllerInstance = new AuthController();

export default controllerInstance;

