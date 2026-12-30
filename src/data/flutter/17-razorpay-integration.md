## 1. What is Razorpay?

Razorpay is a payment gateway that allows users to make online payments through UPI, cards, wallets and net banking.

In Flutter, we use the `razorpay_flutter` package to integrate Razorpay Checkout.

## 2. Step-by-Step Integration

### Step 1: Get Razorpay API Keys

- Create an account on the Razorpay Dashboard.
- Switch to Test Mode.
- Go to Account & Settings → API Keys.
- Generate the Key ID and Key Secret.

**Key ID:** Used in the Flutter application to open Razorpay Checkout.

**Key Secret:** Stored securely on the backend. Never expose it in Flutter.

### Step 2: Install the Package

```bash
flutter pub add razorpay_flutter
```

Import the package:

```dart
import 'package:razorpay_flutter/razorpay_flutter.dart';
```

### Step 3: Initialize Razorpay

Inside `initState()`, initialize the Razorpay instance and register the event listeners.

```dart
_razorpay = Razorpay();

_razorpay.on(
  Razorpay.EVENT_PAYMENT_SUCCESS,
  _handlePaymentSuccess,
);

_razorpay.on(
  Razorpay.EVENT_PAYMENT_ERROR,
  _handlePaymentError,
);
```

We initialize it in `initState()` so that listeners are registered only once per State object.

### Step 4: Call the Backend API

When the user clicks the **Pay Now** button, Flutter calls the backend API to create a Razorpay order.

**Flutter sends:**

- Product ID or Cart ID
- Authentication token

**Backend returns:**

- Razorpay Order ID
- Amount
- Currency

The backend creates the order using the Razorpay Orders API.

**Note:** Razorpay accepts amounts in paise.

Example: ₹500 = 50000 paise.

### Step 5: Open Razorpay Checkout

After receiving the order details from the backend, we open Razorpay Checkout.

```dart
var options = {
  'key': 'RAZORPAY_KEY_ID',
  'order_id': orderId,
  'amount': amount,
  'currency': 'INR',
  'name': 'My App',
};

_razorpay.open(options);
```

The user selects a payment method and completes the payment.

### Step 6: Handle Payment Success and Failure

Razorpay provides three event types:

| Event | Purpose |
|---|---|
| `EVENT_PAYMENT_SUCCESS` | Payment successful |
| `EVENT_PAYMENT_ERROR` | Payment failed or cancelled |
| `EVENT_EXTERNAL_WALLET` | External wallet selected |

On payment success, Flutter receives:

- `paymentId`
- `orderId`
- `signature`

On payment failure, we display an error message and allow the user to retry.

### Step 7: Send Payment Details to the Backend

Flutter sends the following details to the backend verification API:

```json
{
  "razorpay_payment_id": "pay_123",
  "razorpay_order_id": "order_123",
  "razorpay_signature": "signature"
}
```

The backend verifies the signature using the Key Secret and confirms the payment status.

Once the backend confirms the payment, Flutter displays the payment success screen.

**Important:** Never consider the payment completed based only on the Flutter success callback.

### Step 8: Clear Razorpay Listeners

Inside `dispose()`, clear the Razorpay listeners.

```dart
@override
void dispose() {
  _razorpay.clear();
  super.dispose();
}
```

This prevents unnecessary listeners and resource usage.

### Step 9: Test the Payment

- Use Test Mode API keys during development.
- Test successful and failed payments.
- Test payment cancellation.
- Verify the backend response.
- Use Live Mode keys for production.

---

## 3. Complete Payment Flow

```text
User clicks Pay Now
        ↓
Flutter calls backend API
        ↓
Backend creates Razorpay order
        ↓
Backend returns Order ID and amount
        ↓
Flutter opens Razorpay Checkout
        ↓
User completes payment
        ↓
Flutter receives payment callback
        ↓
Flutter sends payment details to backend
        ↓
Backend verifies payment
        ↓
Flutter displays payment confirmation
```

---

## 4. Important Interview Questions

**Q1. How do you integrate Razorpay in Flutter?**

I use the `razorpay_flutter` package, initialize Razorpay in `initState()`, register payment listeners, fetch the order ID from the backend and open Razorpay Checkout. After payment, I send the payment details to the backend for verification.

**Q2. How do you get the API keys?**

From the Razorpay Dashboard under Account & Settings → API Keys.

**Q3. What do you send to the backend before payment?**

The product ID or cart ID and authentication token.

**Q4. What do you send to the backend after payment?**

- Payment ID
- Order ID
- Signature

**Q5. Why do we need an Order ID?**

To associate the payment with the correct order and securely verify the transaction.

**Q6. Can we store the Key Secret in Flutter?**

No. The Key Secret must remain on the backend. Only the Key ID is used in Flutter Checkout.

**Q7. Why do we use initState() and dispose()?**

We initialize Razorpay and register listeners in `initState()`. We clear the listeners in `dispose()`.

**Q8. How do you handle payment failure?**

Using `EVENT_PAYMENT_ERROR`, I capture the error response, display a message and provide a retry option.

**Q9. What happens if the internet disconnects after payment?**

The backend can receive a Razorpay webhook and update the payment status. Flutter can fetch the latest status when connectivity returns.

---

## 5. Final Interview Answer

I integrate Razorpay in Flutter using the `razorpay_flutter` package.

First, I generate API keys from the Razorpay Dashboard. I use the Key ID in Flutter and keep the Key Secret on the backend.

I initialize Razorpay in `initState()` and register success and failure listeners.

When the user clicks Pay Now, I send the product ID to the backend. The backend creates a Razorpay order and returns the order ID and amount.

I pass these details to Razorpay Checkout and open the payment screen.

After successful payment, I receive the payment ID, order ID and signature. I send these details to the backend for verification.

Once the backend confirms the payment, I display the success screen. Finally, I clear the Razorpay listeners in `dispose()`.
