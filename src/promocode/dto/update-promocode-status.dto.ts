import { IsNotEmpty, IsString } from "class-validator";
import { i18nValidationMessage } from "nestjs-i18n";

export class UpdatePromocodeStatusDto {
    @IsNotEmpty({
        message: i18nValidationMessage('validation.IS_ACTIVE_REQUIRED'),
    })
    @IsString({
        message: i18nValidationMessage('validation.IS_ACTIVE_MUST_BE_BOOLEAN'),
    })
    isActive: boolean;
}