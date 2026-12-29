

export function createPaymentPayload() {
  return {
    merchantId: 'MERCHANT-001',
    amount: 150.00,
    currency: 'BRL',
    paymentMethod: 'PIX_QR_CODE',
    qrCodeType: 'DYNAMIC',
    expirationInSeconds: 300
  };
}
