import { Module } from '@nestjs/common';
import {
  AcceptLanguageResolver,
  I18nModule,
  QueryResolver,
  HeaderResolver,
} from 'nestjs-i18n';
import { join } from 'path';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';

import authConfig from './config/authConfig';
import databaseConfig from './config/databaseConfig';
import mailConfig from './config/mailConfig';
import serverConfig from './config/serverConfig';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { MailModule } from './mail/mail.module';
import { MoodleModule } from './moodle/moodle.module';
import { TrainersModule } from './trainers/trainers.module';
import { CoursesModule } from './courses/courses.module';
import { PaymobModule } from './paymob/paymob.module';
import { PromocodeModule } from './promocode/promocode.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [databaseConfig, authConfig, mailConfig, serverConfig],
      isGlobal: true,
      envFilePath: `.env.development`,
    }),
    I18nModule.forRoot({
      fallbackLanguage: 'en',
      loaderOptions: {
        path: join(__dirname, '/i18n/'),
        watch: true,
      },
      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        AcceptLanguageResolver,
        new HeaderResolver(['x-lang']),
      ],
    }),
    MongooseModule.forRoot(
      `mongodb+srv://${databaseConfig().database.username}:${databaseConfig().database.password}@${databaseConfig().host}/${databaseConfig().database.name}?retryWrites=true&w=majority&appName=${databaseConfig().database.name}`,
    ),
    UsersModule,
    AuthModule,
    MailModule,
    MoodleModule,
    TrainersModule,
    CoursesModule,
    PaymobModule,
    PromocodeModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
