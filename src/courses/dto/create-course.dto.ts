import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { i18nValidationMessage } from 'nestjs-i18n';
import { MultilingualTextDto } from 'src/common/dto/multilingualText.dto';
import { ModuleStructureDto } from 'src/common/dto/moduleStructure.dto';
import { Types } from 'mongoose';

export class CreateCourseDto {
  @IsNotEmpty({
    message: i18nValidationMessage('validation.MOODLE_COURSE_ID_REQUIRED'),
  })
  @IsInt({
    message: i18nValidationMessage('validation.MOODLE_COURSE_ID_INVALID'),
  })
  moodleId: number;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.DESCRIPTION_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.DESCRIPTION_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  description: MultilingualTextDto;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.DURATION_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.DURATION_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  duration: MultilingualTextDto;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.TITLE_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.TITLE_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  title: MultilingualTextDto;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.PROGRAM_STRUCTURE_REQUIRED'),
  })
  @IsArray({
    message: i18nValidationMessage(
      'validation.PROGRAM_STRUCTURE_INVALID_ARRAY',
    ),
  })
  @ValidateNested({
    each: true,
    message: i18nValidationMessage('validation.PROGRAM_STRUCTURE_INVALID'),
  })
  @Type(() => ModuleStructureDto)
  program_structure: ModuleStructureDto[];

  @IsNotEmpty({
    message: i18nValidationMessage('validation.BENEFITS_REQUIRED'),
  })
  @IsArray({
    message: i18nValidationMessage('validation.BENEFITS_INVALID_ARRAY'),
  })
  @ValidateNested({
    each: true,
    message: i18nValidationMessage('validation.BENEFITS_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  benefits: MultilingualTextDto[];

  @IsMongoId({ message: 'Trainer ID must be a valid MongoDB ObjectId' })
  trainer: Types.ObjectId;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.INTRO_VIDEO_INVALID'),
  })
  @Matches(
    /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)[A-Za-z0-9_-]{11}(&.*)?$/,
    {
      message: i18nValidationMessage('validation.INTRO_VIDEO_YOUTUBE_INVALID'),
    },
  )
  introVideo?: string;

  @IsOptional()
  @IsBoolean({
    message: i18nValidationMessage('validation.AVAILABILITY_INVALID'),
  })
  isAvailable?: boolean;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.PRICE_REQUIRED'),
  })
  @IsInt({
    message: i18nValidationMessage('validation.PRICE_INVALID'),
  })
  price: number;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.IMAGE_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.IMAGE_INVALID'),
  })
  image: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.LEVEL_REQUIRED'),
  })
  @IsEnum(['Beginner', 'Advanced', 'Business'], {
    message: i18nValidationMessage('validation.LEVEL_INVALID'),
  })
  level: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.CATEGORY_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.CATEGORY_INVALID'),
  })
  category: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.START_DATE_REQUIRED'),
  })
  @IsDateString(
    {},
    {
      message: i18nValidationMessage('validation.START_DATE_INVALID'),
    },
  )
  startDate: string;
}
