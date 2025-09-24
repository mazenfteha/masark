import { IsArray, isDate, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export class CreatePromocodeDto {

    @IsNotEmpty({
        message: i18nValidationMessage('validation.CODE_REQUIRED'),
    })
    @IsString({
        message: i18nValidationMessage('validation.CODE_MUST_BE_STRING'),
    })
    code: string;

    @IsNotEmpty({
        message: i18nValidationMessage('validation.DISCOUNT_TYPE_REQUIRED'),
    })
    @IsString({
        message: i18nValidationMessage('validation.DISCOUNT_TYPE_MUST_BE_percentage_or_fixed'),
    })
    discountType: 'percentage' | 'fixed';

    @IsNotEmpty({
        message: i18nValidationMessage('validation.DISCOUNT_VALUE_REQUIRED'),
    })
    @IsNumber({}, {
        message: i18nValidationMessage('validation.DISCOUNT_VALUE_MUST_BE_NUMBER'),
    })
    discountValue: number;

    @IsOptional()
    @IsDateString({}, {
        message: i18nValidationMessage('validation.EXPIRY_DATE_MUST_BE_A_DATE'),
    })
    expiryDate?: Date;

    @IsOptional()
    @IsNumber({}, {
        message: i18nValidationMessage('validation.USAGE_LIMIT_MUST_BE_NUMBER'),
    })
    usageLimit?: number;

    @IsOptional()
    @IsArray({
        message: i18nValidationMessage('validation.applicableToCourses_MUST_BE_ARRAY'),
    })
    @IsString({ each: true, message: i18nValidationMessage('validation.applicableToCourses_MUST_BE_STRING_ARRAY') })
    applicableToCourses?: string[];

    @IsOptional()
    @IsArray({
        message: i18nValidationMessage('validation.applicableToUsers_MUST_BE_ARRAY'),
    })
    @IsString({ each: true, message: i18nValidationMessage('validation.applicableToUsers_MUST_BE_STRING_ARRAY') })
    applicableToUsers?: string[];

}
