import {z} from "zod/v4";

export const LoginSchema = z.strictObject({
  email: z.email('Email is required').trim().lowercase(),
  password: z.string('Password is required').min(5, "Password must be at least 5 characters long"),
});

export const UserSignupSchema = z.strictObject({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.email(),
  password: z.string().min(5, "Password must be at least 5 characters long"),
  phoneNumber: z.string().optional(),
});