import {createChildLogger} from '../../logger';
import {IUser} from '../../schemas/user.schema';
import userService from './user.service';

export class AdminSeeder {
  private logger = createChildLogger('AdminSeeder');

  constructor() {
    this.logger.info('AdminSeeder initializing');
    this.seed = this.seed.bind(this);
    this.logger.info('AdminSeeder initialized');
  }

  async seed() {
    const adminEmail = process.env.ADMIN_EMAIL || '';
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminName = process.env.ADMIN_NAME || 'Admin';
    const adminRole = 'admin';

    if (!adminEmail || !adminPassword) {
      this.logger.warn('Admin email or password not set in environment variables. Skipping admin seeding.');
      return;
    }

    const adminExists = await userService.getUserByEmail(adminEmail);
    if (adminExists) {
      this.logger.info('Admin user already exists. Skipping seeding.');
      return;
    }

    this.logger.info('Creating admin user', {email: adminEmail});
    try {
      const adminData = {
        email: adminEmail,
        password: adminPassword,
        firstName: adminName,
        lastName: 'Admin',
        role: adminRole,
      } as IUser;

      const adminUser = await userService.registerUser(adminData);
      this.logger.info('Admin user created successfully', {id: adminUser.id, email: adminUser.email});
    } catch (error: Error | any) {
      // @ts-ignore
      this.logger.error('Error creating admin user', {error: error?.message});
    }
  }
}