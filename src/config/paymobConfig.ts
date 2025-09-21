export default () => ({
  apiKey: process.env.PAYMOB_API_KEY,
  secretKey: process.env.PAYMOB_SECRET_KEY,
  publicKey: process.env.PAYMOB_PUBLIC_KEY,
  hmacSecret: process.env.PAYMOB_HMAC_SECRET,
  baseUrl: "https://accept.paymob.com/api",
  iframeUrl: "https://accept.paymob.com/api/acceptance/iframes",
  merchantId: process.env.PAYMOB_MERCHANT_ID,
  cardIntegrationId: process.env.PAYMOB_CARD_INTEGRATION_ID ?? "5145403",
  walletIntegrationId: process.env.PAYMOB_WALLET_INTEGRATION_ID ?? "5145402",
})
