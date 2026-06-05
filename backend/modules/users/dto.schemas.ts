import {z} from "zod/v4";

export const UpdateUserDtoSchema = z.strictObject({
  firstName: z.string().min(1, 'First name is required').optional(),
  lastName: z.string().min(1, 'Last name is required').optional(),
  email: z.email('Invalid email format').trim().toLowerCase().optional(),
  phoneNumber: z.string().optional(),
  createdAt: z.date().optional(),
  updatedAt: z.date().optional(),
})

