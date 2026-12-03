export function lockControls(container) {
  const controls = [...container.querySelectorAll('input,select,button')];
  const initial = controls.map(control => control.disabled);
  controls.forEach(control => { control.disabled = true; });
  return () => controls.forEach((control, index) => { control.disabled = initial[index]; });
}
