import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';
import { i18nValidationMessage } from 'nestjs-i18n';
import BillingData from '../interfaces/billingData';

class BillingDataDto implements BillingData {
  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.BILLING_APARTMENT_INVALID'),
  })
  apartment?: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.BILLING_FIRST_NAME_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.BILLING_FIRST_NAME_INVALID'),
  })
  first_name: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.BILLING_LAST_NAME_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.BILLING_LAST_NAME_INVALID'),
  })
  last_name: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.BILLING_STREET_INVALID'),
  })
  street?: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.BILLING_BUILDING_INVALID'),
  })
  building?: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.BILLING_PHONE_NUMBER_REQUIRED'),
  })
  @IsString({
    message: i18nValidationMessage('validation.BILLING_PHONE_NUMBER_INVALID'),
  })
  phone_number: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.BILLING_CITY_INVALID'),
  })
  city?: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.BILLING_COUNTRY_INVALID'),
  })
  country?: string;

  @IsNotEmpty({
    message: i18nValidationMessage('validation.BILLING_EMAIL_REQUIRED'),
  })
  @Matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, {
    message: i18nValidationMessage('validation.BILLING_EMAIL_INVALID'),
  })
  email: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.BILLING_FLOOR_INVALID'),
  })
  floor?: string;

  @IsOptional()
  @IsString({
    message: i18nValidationMessage('validation.BILLING_STATE_INVALID'),
  })
  state?: string;
}

export default BillingDataDto;
