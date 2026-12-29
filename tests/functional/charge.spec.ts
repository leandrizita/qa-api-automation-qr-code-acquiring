

import { test, expect } from '@playwright/test';
import { createPaymentPayload } from
  '../../src/data/payment.factory';

test.describe('QR Code - Charge API', () => {

  test('Should create a QR Code payment successfully',
    async ({ request }) => {

      const response = await request.post(
        '/api/v1/charges',
        {
          data: createPaymentPayload(),
          headers: {
            'Idempotency-Key': crypto.randomUUID()
          }
        }
      );

      expect(response.status()).toBe(201);

      const body = await response.json();

      expect(body.chargeId).toBeTruthy();
      expect(body.status).toBe('PENDING');
      expect(body.amount).toBe(150);
      expect(body.currency).toBe('BRL');
      expect(body.qrCode.payload).toBeTruthy();
      expect(body.qrCode.expirationDate).toBeTruthy();
    });
});
