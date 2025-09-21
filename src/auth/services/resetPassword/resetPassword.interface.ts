import { User } from 'src/users/user.schema';

export interface IResetPasswordService {
  resetPassword(passwordResetToken: string, newPassword: string): Promise<User>;
}
