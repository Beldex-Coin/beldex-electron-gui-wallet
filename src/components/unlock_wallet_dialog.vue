<template>
  <q-dialog ref="dialog" persistent @hide="onDialogHide" @show="focusInput">
    <!-- Hidden (not closed) while the wallet opens, so the page's full-screen
         loader shows alone and a wrong password can bring the dialog back. -->
    <q-card
      class="beldex-dialog unlock-dialog"
      :class="{ 'unlock-dialog--busy': busy }"
    >
      <button
        type="button"
        class="beldex-dialog__close"
        :aria-label="$t('dialog.buttons.cancel')"
        :disabled="verifying"
        @click="onCancel"
      >
        <img src="~assets/icons/dialog-close.svg" alt="" />
      </button>

      <div class="beldex-dialog__head">
        <div class="beldex-dialog__icon">
          <img src="~assets/icons/dialog-lock.svg" alt="" />
        </div>
        <div>
          <h2 class="beldex-dialog__title">
            {{ $t("dialog.password.heading") }}
          </h2>
          <p class="beldex-dialog__subtitle unlock-dialog__subtitle">
            {{ $t("dialog.password.unlocking", { name: walletName }) }}
          </p>
        </div>
      </div>

      <div class="beldex-dialog__body">
        <div
          class="beldex-input unlock-dialog__input"
          :class="{ 'beldex-input--error': !!error }"
        >
          <input
            ref="input"
            v-model="password"
            class="unlock-dialog__field"
            :type="revealed ? 'text' : 'password'"
            :placeholder="$t('dialog.password.placeholder')"
            :aria-label="$t('fieldLabels.password')"
            :aria-invalid="!!error"
            :disabled="verifying"
            autocomplete="off"
            @keyup.enter="onOk"
          />
          <button
            type="button"
            class="unlock-dialog__reveal"
            :aria-label="
              revealed
                ? $t('dialog.password.hidePassword')
                : $t('dialog.password.showPassword')
            "
            :aria-pressed="revealed"
            @click="revealed = !revealed"
          >
            <img v-if="revealed" src="~assets/icons/password-eye.svg" alt="" />
            <img v-else src="~assets/icons/eye-off.svg" alt="" />
          </button>
        </div>

        <div class="beldex-dialog__note">
          <img src="~assets/icons/note-info.svg" alt="" />
          <span>{{ $t("dialog.password.hint") }}</span>
        </div>
      </div>

      <div class="beldex-dialog__actions">
        <q-btn class="beldex-btn" unelevated no-caps @click="onOk">
          {{ $t("dialog.password.unlock") }}
          <img src="~assets/icons/unlock-arrow.svg" alt="" />
        </q-btn>
      </div>
    </q-card>
  </q-dialog>
</template>

<script>
// Unlock wallet, with or without a password hint. Opened with
// `$q.dialog({ component: UnlockWalletDialog, parent: this, walletName })`; the
// password is handed back through the standard `ok` event, never stored here
// beyond the input's lifetime.
// With a `verify` prop, Unlock first awaits verify(password): a returned error
// message turns the field red, shows as a toast and keeps the dialog open; it
// only emits "ok" and closes once verify resolves without an error.
const BUSY_DELAY_MS = 400;

export default {
  name: "UnlockWalletDialog",
  props: {
    walletName: {
      type: String,
      required: true
    },
    verify: {
      type: Function,
      required: false,
      default: null
    }
  },
  data() {
    return {
      password: "",
      revealed: false,
      error: "",
      verifying: false,
      // True once verify() has run past BUSY_DELAY_MS: the dialog hides and
      // the full-screen loader shows instead.
      busy: false
    };
  },
  watch: {
    password() {
      this.error = "";
    }
  },
  beforeDestroy() {
    clearTimeout(this.busyTimer);
  },
  methods: {
    show() {
      this.$refs.dialog.show();
    },
    hide() {
      this.$refs.dialog.hide();
    },
    focusInput() {
      if (this.$refs.input) {
        this.$refs.input.focus();
      }
    },
    onDialogHide() {
      this.password = "";
      this.error = "";
      this.$emit("hide");
    },
    async onOk() {
      if (this.verifying) return;
      const password = this.password;
      if (this.verify) {
        this.verifying = true;
        this.error = "";
        // A wrong password usually comes back within this delay, so the dialog
        // stays put instead of flickering to the loader and back.
        this.busyTimer = setTimeout(() => {
          this.busy = true;
          this.$q.loading.show({
            delay: 0,
            spinnerColor: "positive"
          });
        }, BUSY_DELAY_MS);
        let errorMessage = null;
        try {
          errorMessage = await this.verify(password);
        } catch (verifyError) {
          errorMessage = this.$t("notification.errors.internalError");
        } finally {
          clearTimeout(this.busyTimer);
          this.verifying = false;
        }
        if (errorMessage) {
          this.busy = false;
          this.$q.loading.hide();
          this.error = errorMessage;
          this.$q.notify({
            type: "negative",
            timeout: 2000,
            message: errorMessage
          });
          this.$nextTick(this.focusInput);
          return;
        }
      }
      this.$emit("ok", password);
      this.hide();
    },
    onCancel() {
      // The wallet is already opening; closing now would only hide the
      // dialog while the app still jumps to the dashboard.
      if (this.verifying) return;
      this.$emit("cancel");
      this.hide();
    }
  }
};
</script>
