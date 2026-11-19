import Vuelidate from "vuelidate";

export default ({ Vue }) => {
  Vue.use(Vuelidate);

  // Validation is handled by Vuelidate; suppress the browser's native
  // constraint-validation bubbles (e.g. on number inputs with min/max).
  // preventDefault only hides the bubble — validity state is unchanged.
  document.addEventListener("invalid", e => e.preventDefault(), true);

  // Chrome also shows the validation message ("Value must be 0.") as a hover
  // tooltip on an invalid input unless the element has a title attribute.
  // An empty title suppresses it without touching min/max/step behaviour.
  const silenceTooltip = e => {
    const el = e.target;
    if (
      el instanceof HTMLInputElement &&
      el.type === "number" &&
      !el.hasAttribute("title")
    ) {
      el.setAttribute("title", "");
    }
  };
  document.addEventListener("mouseover", silenceTooltip, true);
  document.addEventListener("focusin", silenceTooltip, true);
};
