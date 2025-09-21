import { IsOptional, IsString } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export class SocialMediaDto {
  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.FACEBOOK_INVALID'),
  })
  facebook?: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.TWITTER_INVALID'),
  })
  twitter?: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.INSTAGRAM_INVALID'),
  })
  instagram?: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.LINKEDIN_INVALID'),
  })
  linkedin?: string;
}
