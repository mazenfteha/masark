import { IsNotEmpty, IsString } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class MultilingualTextDto {
  @IsNotEmpty({
    message: i18nValidationMessage('validation.EN_TEXT_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.EN_TEXT_INVALID'),
  })
  en: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.AR_TEXT_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.AR_TEXT_INVALID'),
  })
  ar: string;
}
