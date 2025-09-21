import { User } from 'src/users/user.schema';

export interface ISendTokensService {
  sendToken(user: User, token: string): Promise<void>;
}
