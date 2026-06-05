import bcrypt from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";

const JWT_SECRET = String(process.env.JWT_SECRET || 'default') as any;


export const hashPassword = async (password: string): Promise<string> => {
  const salt = bcrypt.genSaltSync(10);
  return bcrypt.hash(password, salt);
}

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
}

export const generateRandomString = (length: number): string => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export const generateRandomNumber = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export const generateProductSKU = (productName: string, category: string): string => {
  // format: CATEGORY-PRODUCTNAME-RANDOMNUMBER
  const rand = generateRandomNumber(1000, 9999);
  const productNameParts = productName.split(' ').map(part => part[0].toUpperCase()).join('');
  const categoryPart = category.replace(/\s+/g, '-').toUpperCase().substring(0, 3);
  return `${categoryPart}-${productNameParts}-${rand}`;
}

export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
}

export const isValidEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export const isValidPhoneNumber = (phone: string): boolean => {
  const re = /^\+?[1-9]\d{1,14}$/; // E.164 format
  return re.test(phone);
}

export const isValidObjectId = (id: string): boolean => {
  const re = /^[a-fA-F0-9]{24}$/; // MongoDB ObjectId format
  return re.test(id);
}

export const capitalizeFirstLetter = (string: string): string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export const generateJWT = (payload: object, expiresIn: string = '30d'): string => {
  return jsonwebtoken.sign(payload, JWT_SECRET, {expiresIn} as any);
}

export const isValidJWT = (token: string): boolean => {
  try {
    jsonwebtoken.verify(token, JWT_SECRET);
    return true;
  } catch (error) {
    return false;
  }
}

export const decodeJWT = (token: string): Record<string, any> => {
  try {
    return jsonwebtoken.verify(token, JWT_SECRET) as Record<string, any>;
  } catch (error) {
    throw new Error('Invalid token');
  }
}
