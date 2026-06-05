import mongoose, {Document, Schema} from 'mongoose';

export interface IUserAddress {
  id: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface IUserBase {
  firstName: string;
  lastName: string;
  email: string;
  role: 'user' | 'admin';
  phoneNumber?: string;
  emailVerified?: boolean;
  addresses: IUserAddress[];
  lastLogin?: Date;
}

export interface IUser extends IUserBase, Document {
  password: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;

  data(): IUserBase & { _id: string, id: string }
}

const userSchema = new Schema<IUser>({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  phoneNumber: {
    type: String,
    trim: true
  },
  addresses: [{
    id: { type: String, required: true },
    street: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    postalCode: { type: String, required: true },
    country: { type: String, required: true },
    isDefault: { type: Boolean, default: false }
  }],
  emailVerified: {
    type: Boolean,
    default: false,
    required: true
  },
  lastLogin: {
    type: Date,
    default: null,
    required: false
  },
  deletedAt: {
    type: Date,
    default: null,
    required: false
  },
}, {
  timestamps: true,
});

userSchema.methods.data = function (): IUserBase & { _id: string, id: string } {
  return {
    _id: this._id.toString(),
    id: this._id.toString(),
    firstName: this.firstName,
    lastName: this.lastName,
    email: this.email,
    role: this.role,
    phoneNumber: this.phoneNumber,
    addresses: this.addresses,
    emailVerified: this.emailVerified || false,
    lastLogin: this.lastLogin || null,
  };
};

export const User = mongoose.model<IUser>('User', userSchema);

