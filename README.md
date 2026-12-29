# QR Code Payment – API Test Automation

## About the Project

This project demonstrates an automated API testing strategy for QR Code payment processing in an acquiring environment.

The solution simulates the payment lifecycle, from charge creation and QR Code generation to payment confirmation and transaction status updates.

The main goal is to validate business rules, API contracts, transaction integrity, security, and integration reliability.

## Business Scenario

A merchant requests a QR Code payment through an acquiring platform.

The platform generates a unique charge, provides the QR Code payload, and waits for payment confirmation from the financial processing service.

After confirmation, the transaction status is updated and a webhook notification is sent to the merchant.

## Tech Stack

- TypeScript
- Node.js
- Playwright API Testing
- JSON Schema / Ajv
- Docker
- GitHub Actions
- Allure Reports

## Test Coverage

- API Functional Testing
- API Contract Testing
- Positive and Negative Testing
- QR Code Validation
- Payment Lifecycle Testing
- Idempotency Testing
- Duplicate Transaction Prevention
- Webhook Validation
- API Security Testing
- Integration Testing
- Resilience and Error Handling

## Critical Business Rules

- Every charge must have a unique identifier.
- Payment amounts must be consistent throughout the transaction lifecycle.
- Duplicate requests must not create duplicate charges.
- Expired QR Codes must not be accepted.
- Payment notifications must be authenticated.
- A confirmed payment must not be processed twice.

## Quality Strategy

This project focuses on backend quality, financial transaction integrity, asynchronous processing, and distributed system reliability.

Special attention is given to idempotency, eventual consistency, message duplication, retry mechanisms, and transaction traceability.

## Disclaimer

This is an educational QA portfolio project. All payment processing and acquiring integrations are simulated. No real financial transactions are performed.

## Author

QA Engineer | Senior Software Quality Analyst

Specialization in API Testing, Test Automation, Backend Quality, Financial Systems, and Distributed Architectures.
