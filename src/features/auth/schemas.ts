import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = loginSchema.extend({
  displayName: z.string().min(2, "Name is too short"),
  termsAccepted: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms and conditions." }),
  }),
});
export type RegisterSchema = z.infer<typeof registerSchema>;

export const forgotPasswordSchema = z.object({
  email: z.string().email("Enter a valid email"),
});
export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export const phoneLoginSchema = z.object({
  phoneNumber: z.string().min(8, "Enter a valid phone number with country code"),
});
export type PhoneLoginSchema = z.infer<typeof phoneLoginSchema>;

export const otpVerifySchema = z.object({
  code: z.string().min(6, "Enter the 6-digit code"),
});
export type OtpVerifySchema = z.infer<typeof otpVerifySchema>;

