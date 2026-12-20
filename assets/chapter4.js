/* Independent, local controls for the fictional microbial mat measurements. */
const matMeasurements = {
  day: [
    ['Surface', '100', '8.0', '8', '0', 'Oxygen increases during illumination.'],
    ['Middle', '12', '1.2', '15', '0.4', 'Tracer data show organic compounds from the surface arriving here; organic carbon is being broken down.'],
    ['Bottom', '0', 'BD', '12', '12', 'Methane is produced, with oxygen below detection.']
  ],
  night: [
    ['Surface', '0', '2.1', '8', '0', 'The surface is no longer illuminated; respiration continues.'],
    ['Middle', '0', 'BD', '15', '2', 'Oxygen falls below detection; organic compounds are still available.'],
    ['Bottom', '0', 'BD', '12', '12', 'The bottom remains anoxic in these example measurements.']
  ]
};
document.querySelectorAll('[data-mat]').forEach(explorer => {
  let period = 'day', layer = 0;
  const render = () => {
    const [name, light, oxygen, carbon, methane, observation] = matMeasurements[period][layer];
    explorer.dataset.currentPeriod = period;
    const values = {'layer-label':name+' · '+(period === 'day'?'Day':'Night'), light,oxygen,carbon,methane,observation};
    Object.entries(values).forEach(([key,value]) => { explorer.querySelector('[data-'+key+']').textContent=value; });
    explorer.querySelectorAll('[data-period]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.period===period)));
    explorer.querySelectorAll('[data-layer]').forEach(b => b.setAttribute('aria-pressed',String(Number(b.dataset.layer)===layer)));
  };
  explorer.querySelectorAll('[data-period]').forEach(b => b.addEventListener('click',()=>{period=b.dataset.period;render();}));
  explorer.querySelectorAll('[data-layer]').forEach(b => b.addEventListener('click',()=>{layer=Number(b.dataset.layer);render();}));
  render();
});
