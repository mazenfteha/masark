import { MailerService } from "@nestjs-modules/mailer"
import { Injectable } from "@nestjs/common"

import serverConfig from "../../../config/serverConfig"
import { User } from "../../../users/user.schema"
import { ISendTokensService } from "./sendToken.service.interface"

@Injectable()
export class SendConfirmationTokenService implements ISendTokensService {
  constructor(private readonly mailerService: MailerService) {}

  async sendToken(user: User, token: string) {
    const url = `${serverConfig().frontendUrl}/auth/confirm?token=${token}`
    await this.mailerService.sendMail({
      to: user.email,
      // from: '"Support Team" <support@example.com>', // override default from
      subject: "Welcome to Masark! Confirm your Email",
      template: "./confirmation",
      context: {
        name: user.firstName,
        confirmation_url: url,
      },
    })
  }
}
