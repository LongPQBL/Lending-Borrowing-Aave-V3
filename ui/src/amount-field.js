const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

// Only renders markup. The caller owns balance, allowance and transaction logic.
export function amountField({action, symbol, usd}) {
  const safe = escapeHtml(symbol);
  const marker = usd ? 'dU' : 'dE';
  const picker = action === 'Repay'
    ? `<span class="token-picker"><button type="button" id="source-trigger" aria-expanded="false" aria-controls="source-menu"><span id="source-token-icon" class="coin ${usd?'usd':'eth'}" aria-hidden="true">${marker}</span><b id="source-label">${safe}</b><span aria-hidden="true">⌄</span></button><span id="source-menu" hidden><button type="button" data-source="wallet">${safe} Wallet</button><button type="button" data-source="atoken">a${safe} Supplied</button></span><select id="source" aria-label="Repayment source" tabindex="-1" hidden><option value="wallet">${safe} Wallet</option><option value="atoken">a${safe} Supplied</option></select></span>`
    : `<span class="token-picker"><span class="coin ${usd?'usd':'eth'}" aria-hidden="true">${marker}</span><b>${safe}</b></span>`;
  return `<label for="amount">Amount</label><div class="amount-field"><div class="amount-field-primary"><input id="amount" type="text" inputmode="decimal" autocomplete="off" placeholder="0">${picker}</div><div class="amount-field-secondary"><span id="amount-usd">$0.00</span><span class="amount-field-controls"><span id="bound"></span><span class="percent-wrap"><button id="percent" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="percent-options">%</button><span id="percent-options" hidden>${[25,50,75].map(n=>`<button type="button" data-percent="${n}">${n}%</button>`).join('')}</span></span><button id="max" type="button">Max</button></span></div></div>`;
}
