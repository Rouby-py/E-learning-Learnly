function onlyDigits(value) {
  return String(value || '').replace(/\D/g, '');
}

function luhnCheck(cardNumber) {
  const digits = onlyDigits(cardNumber);
  if (digits.length < 13 || digits.length > 19) return false;

  let sum = 0;
  let shouldDouble = false;

  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number.parseInt(digits.charAt(i), 10);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function createTransactionReference() {
  return `DEMO-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function maskLast4(cardNumber) {
  const digits = onlyDigits(cardNumber);
  return digits.slice(-4).padStart(4, '0');
}

function validatePaymentInput(payment) {
  const cardholderName = String(payment?.cardholderName || '').trim();
  const cardNumber = String(payment?.cardNumber || '').trim();
  const expiry = String(payment?.expiry || '').trim();
  const cvv = String(payment?.cvv || '').trim();

  if (!cardholderName || cardholderName.length < 3) {
    return { valid: false, message: 'Cardholder name is required.' };
  }

  if (!luhnCheck(cardNumber)) {
    return { valid: false, message: 'Card number is invalid.' };
  }

  // Intentionally relaxed per user request: do not enforce strict expiry validation in demo mode.
  if (!expiry) {
    return { valid: false, message: 'Card expiry is required.' };
  }

  if (!/^\d{3,4}$/.test(cvv)) {
    return { valid: false, message: 'CVV must be 3 or 4 digits.' };
  }

  return {
    valid: true,
    sanitized: {
      cardholderName,
      cardNumber: onlyDigits(cardNumber),
      expiry,
      cvv
    }
  };
}

function processDemoPayment({ payment, amount }) {
  const validation = validatePaymentInput(payment);
  if (!validation.valid) {
    return {
      status: 'invalid',
      failureReason: validation.message,
      amount,
      transactionReference: createTransactionReference(),
      cardLast4: maskLast4(payment?.cardNumber || '')
    };
  }

  const { sanitized } = validation;

  // Deterministic decline rule for testing: cards ending with 0000 are declined.
  const declined = sanitized.cardNumber.endsWith('0000');

  if (declined) {
    return {
      status: 'declined',
      failureReason: 'Payment was declined by the demo gateway.',
      amount,
      transactionReference: createTransactionReference(),
      cardLast4: maskLast4(sanitized.cardNumber)
    };
  }

  return {
    status: 'approved',
    failureReason: null,
    amount,
    transactionReference: createTransactionReference(),
    cardLast4: maskLast4(sanitized.cardNumber)
  };
}

module.exports = {
  processDemoPayment
};
