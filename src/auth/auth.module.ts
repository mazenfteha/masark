import { Module } from "@nestjs/common"
import { JwtModule } from "@nestjs/jwt"
import { PassportModule } from "@nestjs/passport"

import { AuthController } from "./auth.controller"
import { UsersModule } from "src/users/users.module"
import { AccessTokenStrategy } from "./strategies/accessToken.strategy"
import { RefreshTokenStrategy } from "./strategies/refreshToken.strategy"
import { LoginService } from "./services/login/login.service"
import { TokenService } from "./services/token/token.service"
import { RegisterService } from "./services/register/register.service"
import { LogoutService } from "./services/logout/logout.service"
import { ConfirmEmailService } from "./services/confirmEmail/confirmEmail.service"
import { GoogleStrategy } from "./strategies/googleStrategy"
import { GoogleAuthService } from "./services/googleAuth/googleAuth.service"
import { LinkedInAuthService } from "./services/linkedInAuth/linkedInAuth.service"
// import { LinkedInStrategy } from './strategies/linkedInStrategy';
import { ResetPasswordService } from "./services/resetPassword/resetPassword.service"
import { MoodleModule } from "src/moodle/moodle.module"
import { AddPasswordService } from "./services/addPassword/addPassword.service"

@Module({
  controllers: [AuthController],
  providers: [
    LoginService,
    LogoutService,
    ConfirmEmailService,
    RegisterService,
    TokenService,
    AccessTokenStrategy,
    RefreshTokenStrategy,
    GoogleStrategy,
    GoogleAuthService,
    // LinkedInStrategy,
    LinkedInAuthService,
    ResetPasswordService,
    AddPasswordService,
  ],
  imports: [
    UsersModule,
    JwtModule.register({}),
    PassportModule.register({ defaultStrategy: "jwt" }),
    MoodleModule,
  ],
})
export class AuthModule {
  constructor() {}
}
