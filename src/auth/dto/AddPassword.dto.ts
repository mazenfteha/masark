import { IsNotEmpty, IsString, MinLength, Matches } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class AddPasswordDto {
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
