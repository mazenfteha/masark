import {
  IsArray,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { i18nValidationMessage } from 'nestjs-i18n';
import PayMobItem from '../interfaces/paymobItem';
import BillingDataDto from './billing-data.dto';

class ItemDto implements PayMobItem {
  @IsNotEmpty({
    message: i18nValidationMessage('validation.ITEM_NAME_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.ITEM_NAME_INVALID'),
  })
  name: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.ITEM_AMOUNT_REQUIRED'),
  })
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: i18nValidationMessage('validation.ITEM_AMOUNT_INVALID') },
  )
  @Min(0, {
    message: i18nValidationMessage('validation.ITEM_AMOUNT_MIN'),
  })
  amount: number;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.ITEM_DESCRIPTION_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.ITEM_DESCRIPTION_INVALID'),
  })
  description: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.ITEM_QUANTITY_REQUIRED'),
  })
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: i18nValidationMessage('validation.ITEM_QUANTITY_INVALID') },
  )
  @Min(1, {
    message: i18nValidationMessage('validation.ITEM_QUANTITY_MIN'),
  })
  quantity: number;
}

class ReferencePatternDto {
  @IsNotEmpty({
    message: i18nValidationMessage('validation.USER_ID_REQUIRED'),
  })
  @IsMongoId({
    message: i18nValidationMessage('validation.USER_ID_INVALID'),
  })
  user_id: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.COURSE_ID_REQUIRED'),
  })
  @IsMongoId({
    message: i18nValidationMessage('validation.COURSE_ID_INVALID'),
  })
  course_id: string;
}

export class CreatePaymobIntentionDto {
  @IsNotEmpty({
    message: i18nValidationMessage('validation.AMOUNT_REQUIRED'),
  })
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: i18nValidationMessage('validation.AMOUNT_INVALID') },
  )
  @Min(0, {
    message: i18nValidationMessage('validation.AMOUNT_MIN'),
  })
  amount: number;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.CURRENCY_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.CURRENCY_INVALID'),
  })
  currency: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.PAYMENT_METHODS_REQUIRED'),
  })
  @IsArray({
    message: i18nValidationMessage('validation.PAYMENT_METHODS_INVALID_ARRAY'),
  })
  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    {
      each: true,
      message: i18nValidationMessage('validation.PAYMENT_METHODS_INVALID'),
    },
  )
  payment_methods: number[];

  @IsNotEmpty({
    message: i18nValidationMessage('validation.ITEMS_REQUIRED'),
  })
  @IsArray({
    message: i18nValidationMessage('validation.ITEMS_INVALID_ARRAY'),
  })
  @ValidateNested({
    each: true,
    message: i18nValidationMessage('validation.ITEMS_INVALID'),
  })
  @Type(() => ItemDto)
  items: ItemDto[];

  @ValidateNested({
    message: i18nValidationMessage('validation.BILLING_DATA_INVALID'),
  })
  @IsNotEmpty({
    message: i18nValidationMessage('validation.BILLING_DATA_REQUIRED'),
  })
  @ValidateNested({
    message: i18nValidationMessage('validation.BILLING_DATA_INVALID'),
  })
  @Type(() => BillingDataDto)
  billing_data: BillingDataDto;

  @ValidateNested({
    message: i18nValidationMessage('validation.EXTRAS_INVALID'),
  })
  @Type(() => ReferencePatternDto)
  extras: ReferencePatternDto;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.REDIRECTION_URL_INVALID'),
  })
  redirection_url?: string;
}
