import BillingData from './billingData';
import PayMobItem from './paymobItem';

export default interface PayMobIntentionResponse {
  id: string;
  amount: number;
  currency: string;
  payment_methods: number[];
  items: PayMobItem[];
  billing_data: BillingData;
  client_secret: string;
  extras: Record<string, any>;
  special_reference: string;
  notification_url: string;
  redirection_url: string;
  status: string;
  created_at: string;
}
