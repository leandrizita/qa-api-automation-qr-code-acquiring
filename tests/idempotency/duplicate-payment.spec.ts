

import { test, expect } from '@playwright/test';
import { createPaymentPayload } from
  '../../src/data/payment.factory';

test('Should prevent duplicate charge creation',
  async ({ request }) => {

    const idempotencyKey = crypto.randomUUID();
    const payload = createPaymentPayload();

    const firstResponse = await request.post(
      '/api/v1/charges',
      {
        data: payload,
        headers: {
          'Idempotency-Key': idempotencyKey
        }
      }
    );

    const secondResponse = await request.post(
      '/api/v1/charges',
      {
        data: payload,
        headers: {
          'Idempotency-Key': idempotencyKey
        }
      }
    );

    expect(firstResponse.status()).toBe(201);
    expect(secondResponse.status()).toBe(200);

    const first = await firstResponse.json();
    const second = await secondResponse.json();

    expect(second.chargeId).toBe(first.chargeId);
  });
