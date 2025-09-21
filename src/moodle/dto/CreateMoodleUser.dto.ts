import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  Matches,
} from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export default class CreateMoodleUserDto {
  @IsString({ message: i18nValidationMessage('validation.FIRST_NAME_STRING') })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.FIRST_NAME_REQUIRED'),
  })
  firstname: string;

  @IsString({ message: i18nValidationMessage('validation.LAST_NAME_STRING') })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.LAST_NAME_REQUIRED'),
  })
  lastname: string;

  @IsEmail({}, { message: i18nValidationMessage('validation.EMAIL_INVALID') })
  @IsNotEmpty({ message: i18nValidationMessage('validation.EMAIL_REQUIRED') })
  email: string;

  @IsString({ message: i18nValidationMessage('validation.PASSWORD_STRING') })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.PASSWORD_REQUIRED'),
  })
  @MinLength(8, {
    message: i18nValidationMessage('validation.PASSWORD_MIN_LENGTH'),
  })
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[*\-#@$!%*?&])[A-Za-z\d*\-#@$!%*?&]{8,}$/,
    {
      message: i18nValidationMessage('validation.PASSWORD_PATTERN'),
    },
  )
  password: string;
}
