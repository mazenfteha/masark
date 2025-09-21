import { NestFactory } from "@nestjs/core"
import { AppModule } from "./app.module"
import { I18nValidationPipe, I18nValidationExceptionFilter } from "nestjs-i18n"
import * as session from "express-session"

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.enableCors({
    origin: true,
    credentials: true, // Allow cookies/auth headers if needed
  })
  app.use(
    session({
      secret: "your-secret-key", // Use a strong, unique secret
      resave: false,
      saveUninitialized: false,
      cookie: { secure: false }, // Set to true for HTTPS in production
    })
  )
  app.useGlobalPipes(new I18nValidationPipe())

  app.useGlobalFilters(new I18nValidationExceptionFilter())

  await app.listen(process.env.PORT ?? 3000)
}
bootstrap()
