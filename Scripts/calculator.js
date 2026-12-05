const calculatorUsd = document.querySelector('#calculator-usd');
const calculatorRobux = document.querySelector('#calculator-robux');
const calculatorReceived = document.querySelector('#calculator-received');
const calculatorTotal = document.querySelector('#calculator-total');
const calculatorError = document.querySelector('#calculator-error');
const usdPerRobux = 0.0038;
const creatorSharePercent = 70;
const robuxFormat = new Intl.NumberFormat('en-US');

function updateCalculator(source) {
  const fromUsd = source === calculatorUsd;
  const other = fromUsd ? calculatorRobux : calculatorUsd;
  const amount = source.valueAsNumber;
  const received = fromUsd ? Math.round(amount / usdPerRobux) : amount;
  const valid = source.validity.valid && Number.isSafeInteger(received * 100);
  const invalid = !valid && (source.value !== '' || source.validity.badInput);

  other.removeAttribute('aria-invalid');
  if (invalid) source.setAttribute('aria-invalid', 'true');
  else source.removeAttribute('aria-invalid');
  calculatorError.textContent = invalid
    ? (fromUsd ? 'Enter a nonnegative dollar amount with up to two decimal places.' : 'Enter a whole, nonnegative Robux amount.')
    : '';

  if (!valid) {
    other.value = '';
    calculatorReceived.textContent = '…';
    calculatorTotal.textContent = '…';
    return;
  }

  const total = Math.ceil(received * 100 / creatorSharePercent);
  other.value = fromUsd ? String(received) : (received * usdPerRobux).toFixed(2);
  calculatorReceived.textContent = `${robuxFormat.format(received)} Robux`;
  calculatorTotal.textContent = `${robuxFormat.format(total)} Robux`;
}

calculatorUsd.closest('fieldset').disabled = false;
for (const input of [calculatorUsd, calculatorRobux]) {
  input.addEventListener('input', () => updateCalculator(input));
}
updateCalculator(calculatorUsd);
