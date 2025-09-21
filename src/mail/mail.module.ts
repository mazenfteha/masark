import { MailerModule } from '@nestjs-modules/mailer';
import { EjsAdapter } from '@nestjs-modules/mailer/dist/adapters/ejs.adapter';
import { Global, Module } from '@nestjs/common';
import { SendConfirmationTokenService } from './services/sendToken/sendConfirmationToken.service';
import { join } from 'path';
import mailConfig from 'src/config/mailConfig';
import { SendPasswordResetTokenService } from './services/sendToken/sendPasswordResetToken.service';

@Global()
@Module({
  imports: [
    MailerModule.forRootAsync({
      useFactory: async () => ({
        transport: {
          host: mailConfig().host,
          secure: false,
          port: mailConfig().port, // port for secure SMTP
          auth: {
            user: mailConfig().username,
            pass: mailConfig().password,
          },
        },
        defaults: {
          from: `"Masark" <${mailConfig().username}>`,
        },
        template: {
          dir: join(__dirname, '../', '../', 'src', 'mail', 'templates'),
          adapter: new EjsAdapter(),
          options: {
            strict: false,
          },
        },
      }),
    }),
  ],
  providers: [SendConfirmationTokenService, SendPasswordResetTokenService],
  exports: [SendConfirmationTokenService, SendPasswordResetTokenService],
})
export class MailModule {}
