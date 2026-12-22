<template>
  <div class="swap-agreement">
    <label v-if="partnerLinks" class="swap-agreement__item">
      <q-checkbox
        :value="partnerAccepted"
        color="secondary"
        size="sm"
        @input="isChecked => $emit('update:partnerAccepted', isChecked)"
      />
      <span>
        {{ $t("titles.swap.partnerTermsAgreePrefix") }}
        <a @click.prevent="$emit('openLink', partnerLinks.termsLink)">{{
          $t("titles.swap.termsOfService")
        }}</a>
        {{ $t("titles.swap.and") }}
        <a @click.prevent="$emit('openLink', partnerLinks.privacyPolicyLink)">{{
          $t("titles.swap.privacyPolicy")
        }}</a>
        {{
          $t("titles.swap.partnerTermsAgreeSuffix", { partner: partnerName })
        }}
      </span>
    </label>
    <label class="swap-agreement__item">
      <q-checkbox
        :value="swapspaceAccepted"
        color="secondary"
        size="sm"
        @input="isChecked => $emit('update:swapspaceAccepted', isChecked)"
      />
      <span>
        {{ $t("titles.swap.swapspaceTermsAccept") }}
        <a @click.prevent="$emit('openLink', swapspaceLinks.termsLink)">{{
          $t("titles.swap.termsOfUse")
        }}</a>
        {{ $t("titles.swap.and") }}
        <a
          @click.prevent="$emit('openLink', swapspaceLinks.privacyPolicyLink)"
          >{{ $t("titles.swap.privacyPolicy") }}</a
        >
      </span>
    </label>
  </div>
</template>

<script>
import { PARTNER_TERMS } from "./swapPartnerTerms";

// The SwapSpace agreement checkboxes: the partner exchange's own terms (only
// when links are known for it) and SwapSpace's terms. All shown must be
// ticked before an exchange is created.
export default {
  name: "SwapAgreement",
  props: {
    partner: {
      type: String,
      default: ""
    },
    partnerName: {
      type: String,
      default: ""
    },
    swapspaceLinks: {
      type: Object,
      required: true
    },
    partnerAccepted: {
      type: Boolean,
      default: false
    },
    swapspaceAccepted: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    // Only partners with confirmed links get their own checkbox.
    partnerLinks() {
      return PARTNER_TERMS[this.partner] || null;
    }
  },
  watch: {
    // Without partner links there is no partner checkbox, so SwapSpace's
    // own terms checkbox is the only agreement and the partner one is met.
    // Parents reset partnerAccepted (new offer, dialog reopened): re-assert.
    partnerLinks: {
      immediate: true,
      handler: "acceptWithoutPartnerLinks"
    },
    partnerAccepted: "acceptWithoutPartnerLinks"
  },
  methods: {
    acceptWithoutPartnerLinks() {
      if (!this.partnerLinks && !this.partnerAccepted) {
        this.$emit("update:partnerAccepted", true);
      }
    }
  }
};
</script>

<style lang="scss">
.swap-agreement {
  display: flex;
  flex-direction: column;
  gap: var(--beldex-space-2);
  &__item {
    display: flex;
    align-items: center;
    gap: var(--beldex-space-2);
    font-family: var(--beldex-font-mono);
    font-size: 11px;
    line-height: 18px;
    color: var(--beldex-text-secondary);
    a {
      color: var(--beldex-accent);
      text-decoration: underline;
      cursor: pointer;
    }
  }

  // Checkbox in the wallet's square style: dark box with a hairline border;
  // checked = green border and a small green square (same as the swap page).
  .q-checkbox {
    .q-checkbox__bg {
      background-color: #000;
      border: 1px solid var(--beldex-text-muted);
      border-radius: 0;
    }
    .q-checkbox__svg {
      display: none;
    }
    .q-checkbox__inner::before,
    .q-focus-helper {
      display: none;
    }
    .q-checkbox__inner--truthy .q-checkbox__bg {
      background-color: #000 !important; // beats Quasar's filled `currentColor`
      border-color: var(--beldex-accent);
      &::after {
        content: "";
        position: absolute;
        top: 3px;
        right: 3px;
        bottom: 3px;
        left: 3px;
        background-color: var(--beldex-accent);
      }
    }
  }
}
</style>
