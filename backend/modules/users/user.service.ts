import {IUser, IUserAddress, User} from '../../schemas/user.schema';
import {generateUUID, hashPassword} from "../../utils";
import {createChildLogger} from "../../logger";

export class UserService {
  private logger = createChildLogger('UserService');

  constructor() {
    this.registerUser = this.registerUser.bind(this);
    this.getUserById = this.getUserById.bind(this);
    this.updateUser = this.updateUser.bind(this);
    this.addAddress = this.addAddress.bind(this);
    this.updateAddress = this.updateAddress.bind(this);
    this.deleteAddress = this.deleteAddress.bind(this);
    this.deleteUser = this.deleteUser.bind(this);
    this.getAllUsers = this.getAllUsers.bind(this);
  }

  async registerUser(userData: Partial<IUser>): Promise<IUser> {
    const existingUser = await User.findOne({ email: userData.email, deletedAt: null });
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    if (!userData.password) {
      throw new Error('Please enter a password');
    }

    this.logger.info('creating user');
    const hashedPassword = await hashPassword(userData.password)
    const user = new User({
      ...userData,
      password: hashedPassword
    });

    return await user.save();
  }

  async getUserById(userId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user || user.deletedAt) {
      throw new Error('User not found');
    }
    return user;
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    const user = await User.findOne({email, deletedAt: null});
    return user || null;
  }

  async updateUser(userId: string, updateData: Partial<IUser>): Promise<IUser> {
    if (updateData.password) {
      updateData.password = await hashPassword(updateData.password);
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!user || user.deletedAt) {
      throw new Error('User not found');
    }

    return user;
  }

  async addAddress(userId: string, address: IUser['addresses'][0]): Promise<IUser> {
    const user = await this.getUserById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    // If this is the first address or isDefault is true, make it the default
    if (user.addresses.length === 0 || address.isDefault) {
      user.addresses.forEach(addr => addr.isDefault = false);
    }

    address.id = generateUUID();
    user.addresses.push(address);
    return await user.save();
  }

  async updateAddress(
    userId: string,
    addressId: string,
    addressData: Partial<IUserAddress>
  ): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const addressIndex = user.addresses.findIndex(
      addr => addr.id === addressId
    );

    if (addressIndex === -1) {
      throw new Error('Address not found');
    }

    // Handle default address changes
    if (addressData.isDefault) {
      user.addresses.forEach(addr => addr.isDefault = false);
    }

    user.addresses[addressIndex] = {
      ...user.addresses[addressIndex],
      ...addressData
    };

    return await user.save();
  }

  async deleteAddress(userId: string, addressId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const addressIndex = user.addresses.findIndex(
      addr => addr.id === addressId
    );

    if (addressIndex === -1) {
      throw new Error('Address not found');
    }

    user.addresses.splice(addressIndex, 1);

    // If we deleted the default address and there are other addresses,
    // make the first one the default
    if (user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    return await user.save();
  }

  async deleteUser(userId: string): Promise<void> {
    const user = await this.getUserById(userId);
    user.deletedAt = new Date();
    await user.save();
  }

  async getAllUsers({limit = 20, page = 1, search = '', role = 'user'}) {
    const baseQuery = role ? { role } : {};
    const query = {
      ...baseQuery,
      deletedAt: null // Ensure we only get non-deleted users
    } as Record<string, any>;

    if (search) {
      query['$or'] = [
        {firstName: {$regex: search, $options: 'i'}},
        {lastName: {$regex: search, $options: 'i'}},
        {email: {$regex: search, $options: 'i'}}
      ];
    }

    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      User.find(query).skip(skip).limit(limit),
      User.countDocuments(query)
    ]);

    return {
      count: total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      itemsPerPage: limit,
      results: users.map(user => user.data())
    };
  }
}

const serviceInstance = new UserService;
export default serviceInstance;