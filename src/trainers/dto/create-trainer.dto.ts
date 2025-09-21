import {
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { i18nValidationMessage } from 'nestjs-i18n';
import { MultilingualTextDto } from 'src/common/dto/multilingualText.dto';
import { SocialMediaDto } from 'src/common/dto/socialMedia.dto';

export class CreateTrainerDto {
  @IsNotEmpty({
    message: i18nValidationMessage('validation.DESCRIPTION_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.DESCRIPTION_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  description: MultilingualTextDto;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.NAME_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.NAME_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  name: MultilingualTextDto;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.PROFILE_IMAGE_INVALID'),
  })
  profileImage?: string;

  @IsOptional()
  @ValidateNested({
    message: i18nValidationMessage('validation.SOCIAL_MEDIA_INVALID'),
  })
  @Type(() => SocialMediaDto)
  socialMedia?: SocialMediaDto;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.TITLE_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.TITLE_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  title: MultilingualTextDto;
}
