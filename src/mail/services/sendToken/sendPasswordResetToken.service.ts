import { MailerService } from "@nestjs-modules/mailer"
import { Injectable } from "@nestjs/common"

import serverConfig from "../../../config/serverConfig"
import { User } from "../../../users/user.schema"
import { ISendTokensService } from "./sendToken.service.interface"

@Injectable()
export class SendPasswordResetTokenService implements ISendTokensService {
  constructor(private readonly mailerService: MailerService) {}

  async sendToken(user: User, token: string) {
    const url = `${serverConfig().frontendUrl}/auth/password-reset?token=${token}`
    await this.mailerService.sendMail({
      to: user.email,
      // from: '"Support Team" <support@example.com>', // override default from
      subject: "Welcome to Masark! Reset your password",
      template: "./passwordReset",
      context: {
        name: user.firstName,
        passwordReset_url: url,
      },
    })
  }
}
