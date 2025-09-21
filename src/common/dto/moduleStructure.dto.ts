export class CreateCourseDto {}
import { IsArray, IsNotEmpty, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { i18nValidationMessage } from 'nestjs-i18n';
import { MultilingualTextDto } from 'src/common/dto/multilingualText.dto';

export class ModuleStructureDto {
  @IsNotEmpty({
    message: i18nValidationMessage('validation.MODULE_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.MODULE_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  module: MultilingualTextDto;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.TOPICS_REQUIRED'),
  })
  @IsArray({
    message: i18nValidationMessage('validation.TOPICS_INVALID_ARRAY'),
  })
  @ValidateNested({
    each: true,
    message: i18nValidationMessage('validation.TOPICS_INVALID'),
  })
  @Type(() => MultilingualTextDto)
  topics: MultilingualTextDto[];
}
