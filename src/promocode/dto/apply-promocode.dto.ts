import { IsNotEmpty, IsOptional, IsString } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export class ApplyPromocodeDto {
    
    @IsNotEmpty({
        message: i18nValidationMessage('validation.CODE_REQUIRED'),
    })
    @IsString({
        message: i18nValidationMessage('validation.CODE_MUST_BE_STRING'),
    })
    code: string;

    @IsNotEmpty({
        message: i18nValidationMessage('validation.COURSE_ID_REQUIRED'),
    })
    @IsString({
        message: i18nValidationMessage('validation.COURSE_ID_MUST_BE_STRING'),
    })
    courseId: string;

    @IsOptional()
    @IsString({
        message: i18nValidationMessage('validation.USER_ID_MUST_BE_STRING'),
    })
    userId?: string;
}