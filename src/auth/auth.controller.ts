import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
  Query,
  UseInterceptors,
  Res,
} from "@nestjs/common"

import { LoginDto } from "src/auth/dto/login.dto"
import { RegisterDto } from "src/auth/dto/register.dto"
import { AccessTokenGuard } from "./guards/accessToken.guard"
import { RefreshTokenGuard } from "./guards/refreshToken.guard"
import { LoginService } from "./services/login/login.service"
import { RegisterService } from "./services/register/register.service"
import { TokenService } from "./services/token/token.service"
import { LogoutService } from "./services/logout/logout.service"
import { ConfirmEmailService } from "./services/confirmEmail/confirmEmail.service"
import AuthRequest from "./types/authRequest"
import { GoogleGuard } from "./guards/google.guard"
// import { LinkedinGuard } from "./guards/linkedIn.guard"
import { ResetPasswordService } from "./services/resetPassword/resetPassword.service"
import { ResetPasswordDto } from "./dto/resetPassword.dto"
import { AddPasswordService } from "./services/addPassword/addPassword.service"
import { AddPasswordDto } from "./dto/AddPassword.dto"
import { UserDto } from "src/users/dto/user.dto"
import { SerializeInterceptor } from "src/common/interceptors/serialize.interceptor"
import { SendPasswordResetDto } from "./dto/sendPasswordReset"
import { GoogleAuthService } from "./services/googleAuth/googleAuth.service"
import serverConfig from "src/config/serverConfig"
import { LinkedInAuthService } from "./services/linkedInAuth/linkedInAuth.service"

@Controller("auth")
export class AuthController {
  constructor(
    private readonly registerService: RegisterService,
    private readonly loginService: LoginService,
    private readonly tokenService: TokenService,
    private readonly logoutService: LogoutService,
    private readonly confirmEmailService: ConfirmEmailService,
    private readonly resetpasswordService: ResetPasswordService,
    private readonly addPasswordService: AddPasswordService,
    private readonly googleAuthService: GoogleAuthService,
    private readonly linkedInAuthService: LinkedInAuthService
  ) {}

  @Get("google")
  @UseGuards(GoogleGuard)
  async googleAuth(@Req() req) {
    // Initiates Google OAuth flow
  }

  @Get("google/callback")
  @UseGuards(GoogleGuard)
  async googleAuthRedirect(@Req() req, @Res() res) {
    const tokens = await this.googleAuthService.googleLogin(req.user)
    // console.log("Google tokens:", tokens)
    const injectedUrl = `${serverConfig().frontendUrl}/auth/google/callback?accessToken=${tokens.accessToken}&refreshToken=${tokens.refreshToken}`
    // console.log("Redirecting to:", injectedUrl)
    res.redirect(injectedUrl)
    return res
  }

  // @Get("linkedin")
  // @UseGuards(LinkedinGuard)
  // async linkedinAuth(@Req() req) {
  //   // Initiates LinkedIn OAuth flow
  // }

  // @Get("linkedin/callback")
  // @UseGuards(LinkedinGuard)
  // async linkedinAuthRedirect(@Req() req, @Res() res) {
  //   const tokens = await this.linkedInAuthService.linkedInLogin(req.user)
  //   // console.log("Google tokens:", tokens)
  //   const injectedUrl = `${serverConfig().frontendUrl}/auth/linkedin/callback?accessToken=${tokens.accessToken}&refreshToken=${tokens.refreshToken}`
  //   // console.log("Redirecting to:", injectedUrl)
  //   res.redirect(injectedUrl)
  //   return res
  // }

  @Post("login")
  login(@Body() loginDto: LoginDto) {
    return this.loginService.login(loginDto.email, loginDto.password)
  }

  @Post("register")
  register(@Body() registerDto: RegisterDto) {
    return this.registerService.register(registerDto)
  }

  @UseInterceptors(new SerializeInterceptor(UserDto))
  @UseGuards(AccessTokenGuard)
  @Post("confirm")
  confirm(@Query("token") token: string, @Req() req: AuthRequest) {
    return this.confirmEmailService.confirmEmail(token, req.user["email"])
  }

  @Post("send-password-reset")
  sendPasswordReset(@Body() sendPasswordResetDto: SendPasswordResetDto) {
    return this.tokenService.sendPasswordResetToken(sendPasswordResetDto.email)
  }

  @Post("password-reset")
  passwordReset(
    @Body() resetPasswordDto: ResetPasswordDto,
    @Query("token") token: string
  ) {
    return this.resetpasswordService.resetPassword(
      token,
      resetPasswordDto.password
    )
  }

  @UseGuards(AccessTokenGuard)
  @Post("add-password")
  addPassword(@Body() addPasswordDto: AddPasswordDto, @Req() req: AuthRequest) {
    return this.addPasswordService.addPassword(
      req.user.email,
      addPasswordDto.password
    )
  }

  @UseGuards(RefreshTokenGuard)
  @Post("refresh")
  refreshTokens(@Req() req: AuthRequest) {
    return this.tokenService.refreshTokens(
      req.user["refreshToken"],
      req.user["sub"]
    )
  }

  @UseGuards(AccessTokenGuard)
  @Get("logout")
  logout(@Req() req: AuthRequest) {
    return this.logoutService.logout(req.user["id"])
  }
}
