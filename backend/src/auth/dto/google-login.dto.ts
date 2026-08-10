import { IsEmail, IsOptional, IsString } from 'class-validator';

/**
 * Simplified Google login: expects the email + name already verified
 * on the client via Google Identity Services. For production, verify
 * the Google ID token server-side with `google-auth-library` before
 * trusting the email.
 */
export class GoogleLoginDto {
  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  fullName?: string;
}
