// EIP-6963 metadata is self-attested. Never treat wallet names or RDNS as verified.
export function createWalletDiscovery(target, onChange = () => {}) {
  const providers = new Map();
  const safeIcon = icon => typeof icon === 'string' && icon.length <= 1_000_000 && /^data:image\/(?:png|webp|jpeg|svg\+xml)(?:;base64)?,/i.test(icon) ? icon : '';
  target.addEventListener('eip6963:announceProvider', event => {
    const {info, provider} = event.detail || {};
    if (!info || typeof info.uuid !== 'string' || !info.uuid || typeof info.name !== 'string' || !info.name.trim() || typeof provider?.request !== 'function') return;
    if (providers.has(info.uuid) || [...providers.values()].some(entry => entry.provider === provider)) return;
    providers.set(info.uuid, {id: info.uuid, name: info.name.trim().slice(0, 80), icon: safeIcon(info.icon), provider});
    onChange();
  });
  const request = () => target.dispatchEvent(new Event('eip6963:requestProvider'));
  const list = () => {
    const found = [...providers.values()];
    const legacy = target.ethereum;
    if (typeof legacy?.request === 'function' && !found.some(entry => entry.provider === legacy)) found.push({id:'legacy',name:legacy.isMetaMask?'MetaMask':'Browser wallet',icon:'',provider:legacy});
    return found;
  };
  request();
  return {request,list};
}
