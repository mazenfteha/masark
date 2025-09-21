import { IsInt, IsOptional, Min, IsIn } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';

export default class CreateMoodleCourseEnrollmentDto {
  @IsInt({
    message: i18nValidationMessage('validation.USER_ID_INVALID'),
  })
  @Min(1, {
    message: i18nValidationMessage('validation.USER_ID_MIN'),
  })
  userId: number;

  @IsInt({
    message: i18nValidationMessage('validation.COURSE_ID_INVALID'),
  })
  @Min(1, {
    message: i18nValidationMessage('validation.COURSE_ID_MIN'),
  })
  courseId: number;

  @IsInt({
    message: i18nValidationMessage('validation.ROLE_ID_INVALID'),
  })
  @Min(1, {
    message: i18nValidationMessage('validation.ROLE_ID_MIN'),
  })
  roleId: number;

  @IsOptional()
  @IsInt({
    message: i18nValidationMessage('validation.TIMESTART_INVALID'),
  })
  @Min(0, {
    message: i18nValidationMessage('validation.TIMESTART_MIN'),
  })
  timestart?: number;

  @IsOptional()
  @IsInt({
    message: i18nValidationMessage('validation.TIMEEND_INVALID'),
  })
  @Min(0, {
    message: i18nValidationMessage('validation.TIMEEND_MIN'),
  })
  timeend?: number;

  @IsOptional()
  @IsInt({
    message: i18nValidationMessage('validation.SUSPEND_INVALID'),
  })
  @IsIn([0, 1], {
    message: i18nValidationMessage('validation.SUSPEND_INVALID_VALUE'),
  })
  suspend?: number;
}
