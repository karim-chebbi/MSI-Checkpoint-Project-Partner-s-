import {IUser, User} from '../../schemas/user.schema';
import {comparePassword, decodeJWT, generateJWT} from "../../utils";
import {createChildLogger} from "../../logger";
import {UserJWTPayload} from "../../types";
import {BadRequestException, NotFoundException, UnauthorizedException} from '../../utils/exceptions'

class AuthService {
  private readonly logger = createChildLogger('AuthService');

  constructor() {
    this.logger.info('AuthService initializing');
    this.login = this.login.bind(this);
    this.validateToken = this.validateToken.bind(this);
    this.logger.info('AuthService initialized');
  }

  async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
    const user = await User.findOne({ email, deletedAt: null });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    this.logger.info('Attempting user login', { email });
    const isValidPassword = await comparePassword(password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const jwtPayload: UserJWTPayload = {userId: String(user._id), email: user.email, role: user.role}
    const token = generateJWT(jwtPayload);

    user.lastLogin = new Date();
    await user.save();
    this.logger.info('User login successful', { userId: user._id, email });
    return { user, token };
  }

  async validateToken(token: string): Promise<IUser> {
    try {
      const decoded = decodeJWT(token) as UserJWTPayload;
      const user = await User.findById(decoded.userId);
      if (!user || user.deletedAt) {
        throw new NotFoundException('User not found');
      }
      return user;
    } catch (error) {
      throw new BadRequestException('Invalid token');
    }
  }
}

const authService = new AuthService();
export default authService;
