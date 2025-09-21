import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { I18nService } from 'nestjs-i18n';

import { User } from '../../../users/user.schema';
import { TokenService } from '../token/token.service';

@Injectable()
export class LinkedInAuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly i18n: I18nService,
    private readonly tokenService: TokenService,
  ) {}

  async linkedInLogin(user: any) {
    if (!user)
      throw new UnauthorizedException(this.i18n.t('auth.NO_LINKEDIN_ACCOUNT'));

    console.log('user', user);
    let existingUser = await this.userModel.findOne({ email: user.email });
    if (!existingUser) {
      existingUser = await this.userModel.create({
        email: user.email,
        firstName: user.name,
        providerId: user.providerId,
        Provider: 'linkedin',
        confirmed: true,
      });
    } else if (!existingUser.provider) {
      // Link LinkedIn account to existing user
      existingUser.providerId = user.id;
      existingUser.provider = 'linkedin';
      await existingUser.save();
    }

    // update refresh token in DB and send tokens
    const tokens = await this.tokenService.getTokens(existingUser);
    await this.tokenService.updateRefreshToken(
      existingUser.id,
      tokens['refreshToken'] as string,
    );
    return tokens;
  }
}
