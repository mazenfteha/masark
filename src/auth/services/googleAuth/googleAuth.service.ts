import { Injectable, UnauthorizedException } from "@nestjs/common"
import { InjectModel } from "@nestjs/mongoose"
import { Model } from "mongoose"
import { I18nService } from "nestjs-i18n"

import { User } from "../../../users/user.schema"
import { TokenService } from "../token/token.service"

@Injectable()
export class GoogleAuthService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<User>,
    private readonly i18n: I18nService,
    private readonly tokenService: TokenService
  ) {}

  async googleLogin(user: any) {
    if (!user)
      throw new UnauthorizedException(this.i18n.t("auth.NO_GOOGLE_ACCOUNT"))

    let existingUser = await this.userModel.findOne({ email: user.email })
    if (!existingUser) {
      existingUser = await this.userModel.create({
        email: user.email,
        profileImage: user.profileImage,
        firstName: user.firstName,
        lastName: user.lastName,
        providerId: user.providerId,
        provider: "google",
        confirmed: true,
        havePassword: false,
      })
    } else if (!existingUser.provider) {
      // Link Google account to existing user
      existingUser.providerId = user.id
      existingUser.provider = "google"
      await existingUser.save()
    }

    // update refresh token in DB and send tokens
    const tokens = await this.tokenService.getTokens(existingUser)
    await this.tokenService.updateRefreshToken(
      existingUser.id,
      tokens["refreshToken"] as string
    )
    return tokens
  }
}
