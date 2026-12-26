/**
 * Swap exchange feature flags.
 * Set a value to false to disable that provider at runtime.
 * `changelly` and `quickex` are picked automatically (Changelly first) on the
 * Exchange tab. `swapspace` only shows or hides the Swapspace tab; it is never
 * picked automatically.
 * @type {{ changelly: boolean, swapspace: boolean, quickex: boolean }}
 */
export const swapExchangeList = Object.freeze({
  changelly: false,
  swapspace: true,
  quickex: false
});

/**
 * The exchange to assume before the backend has picked one: the first enabled
 * provider in the order Changelly, QuickEx, Swapspace.
 * @returns {"changelly"|"quickex"|"swapspace"}
 */
export const getDefaultSwapExchange = () => {
  if (swapExchangeList.changelly) return "changelly";
  if (swapExchangeList.quickex) return "quickex";
  if (swapExchangeList.swapspace) return "swapspace";
  return "changelly";
};
