import { JwtService } from '@nestjs/jwt';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';

import authConfig from 'src/config/authConfig';
import { IResetPasswordService } from './resetPassword.interface';
import JwtPayload from 'src/auth/types/jwtPayload';
import { User, UserDocument } from 'src/users/user.schema';
import { FindUserService } from 'src/users/services/findUser.service';
import { UpdateUserService } from 'src/users/services/updateUser.service';
import { hash } from 'bcrypt';

@Injectable()
export class ResetPasswordService implements IResetPasswordService {
  constructor(
    private readonly findUser: FindUserService,
    private readonly updateUser: UpdateUserService,
    private readonly jwtService: JwtService,
    private readonly i18n: I18nService,
  ) {}

  async resetPassword(
    passwordResetToken: string,
    newPassword: string,
  ): Promise<User> {
    let payload: JwtPayload;
    // check the token validation
    try {
      // if token is valide extract the payload
      payload = await this.jwtService.verifyAsync(passwordResetToken, {
        secret: authConfig().passwordResetJWT.secret,
      });
      // if token is not valide throw an error
    } catch (_error) {
      // console.log(_error);
      throw new BadRequestException(this.i18n.t('auth.TOKEN_NV'));
    }

    // if the token is valid update the password
    const user: UserDocument | null = await this.findUser.findOne({
      email: payload.email,
    });
    if (!user) {
      throw new NotFoundException(
        this.i18n.t('auth.EMAIL_NF', { args: { email: payload.email } }),
      );
    }

    user.password = await hash(newPassword, 10);
    this.updateUser.update(user._id.toHexString(), user);
    return user;
  }
}
