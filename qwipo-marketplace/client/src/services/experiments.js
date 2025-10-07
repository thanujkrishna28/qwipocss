// Simple in-app experiment flags. Replace with /experiments API later.
export const experiments = {
  exp_search_injection_v1: { enabled: true, variant: 'blend_topk' },
  exp_pdp_fbt_v1: { enabled: true, variant: 'bundles_then_similar' },
};

export function getVariant(name) {
  const exp = experiments[name];
  return exp?.enabled ? exp.variant : 'control';
}

export default experiments;
