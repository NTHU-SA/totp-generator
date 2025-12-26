function getCurrentSeconds() {
  return Math.round(new Date().getTime() / 1000);
}

function stripSpaces(str) {
  return (str || "").replace(/\s/g, "");
}

function truncateTo(str, digits) {
  if (typeof str !== "string") {
    return "------";
  }

  if (str.length <= digits) {
    return str;
  }

  return str.slice(-digits);
}

const AVAILABLE_ALGORITHMS = ["SHA1", "SHA256", "SHA512"];

const app = Vue.createApp({
  data() {
    return {
      secret_key: "JBSWY3DPEHPK3PXP",
      digits: 6,
      period: 30,
      algorithm: "SHA1",
      appName: "TOTP Token",
      updatingIn: 30,
      token: "------",
      showSettings: false,
      clipboardButton: null,
      copied: false,
      copyResetHandle: null,
      availableAlgorithms: AVAILABLE_ALGORITHMS,
    };
  },

  mounted() {
    this.loadFromUrl();
    this.syncUrl();
    this.update();
    this.intervalHandle = setInterval(this.update, 1000);
    this.clipboardButton = new ClipboardJS("#clipboard-button");
    this.clipboardButton.on("success", this.handleCopySuccess);
  },

  beforeUnmount() {
    clearInterval(this.intervalHandle);
    if (this.clipboardButton) {
      this.clipboardButton.destroy();
    }
  },

  computed: {
    totp() {
      return new OTPAuth.TOTP({
        algorithm: this.algorithm,
        digits: this.digits,
        period: this.period,
        secret: OTPAuth.Secret.fromBase32(stripSpaces(this.secret_key)),
      });
    },

    displayName() {
      const trimmed = (this.appName || "").trim();
      return trimmed.length ? trimmed : "TOTP Token";
    },

    progressPercent() {
      if (!this.period || this.period <= 0) {
        return 0;
      }
      const elapsed = this.period - this.updatingIn;
      const clamped = Math.max(0, Math.min(this.period, elapsed));
      return Math.round((clamped / this.period) * 100);
    },

    copyLabel() {
      return this.copied ? "Copied" : "Copy code";
    },
  },

  watch: {
    secret_key: "handleSettingsChange",
    digits: "handleSettingsChange",
    period: "handleSettingsChange",
    algorithm: "handleSettingsChange",
    appName: "handleSettingsChange",
  },

  methods: {
    update() {
      this.digits = this.safeDigits(this.digits);
      this.period = this.safePeriod(this.period);
      this.algorithm = this.safeAlgorithm(this.algorithm);

      this.updatingIn = this.period - (getCurrentSeconds() % this.period);

      if (!this.secret_key) {
        this.token = "------";
        return;
      }

      try {
        this.token = truncateTo(this.totp.generate(), this.digits);
      } catch (error) {
        this.token = "------";
      }
    },

    loadFromUrl() {
      const url = new URL(window.location.href);
      const params = url.searchParams;

      const hashKey = url.hash.replace(/[#\/]+/, "").trim();
      if (hashKey) {
        this.secret_key = hashKey;
      }

      if (params.has("key")) {
        this.secret_key = params.get("key");
      }

      if (params.has("digits")) {
        this.digits = this.safeDigits(params.get("digits"));
      }

      if (params.has("period")) {
        this.period = this.safePeriod(params.get("period"));
      }

      if (params.has("algorithm")) {
        this.algorithm = this.safeAlgorithm(params.get("algorithm"));
      }

      if (params.has("name")) {
        this.appName = params.get("name");
      }
    },

    syncUrl() {
      const url = new URL(window.location.href);
      const params = url.searchParams;

      this.setParam(params, "name", (this.appName || "").trim());
      this.setParam(params, "key", (this.secret_key || "").trim());
      params.set("digits", this.digits);
      params.set("period", this.period);
      params.set("algorithm", this.algorithm);

      url.search = params.toString();
      history.replaceState({}, "", url.toString());
    },

    setParam(params, key, value) {
      if (value && value.length) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    },

    handleSettingsChange() {
      this.syncUrl();
      this.update();
    },

    toggleSettings() {
      this.showSettings = !this.showSettings;
    },

    handleCopySuccess() {
      this.copied = true;
      if (this.copyResetHandle) {
        clearTimeout(this.copyResetHandle);
      }
      this.copyResetHandle = setTimeout(() => {
        this.copied = false;
      }, 1400);
    },

    safeDigits(value) {
      const parsed = Number(value);
      if (!Number.isFinite(parsed)) {
        return 6;
      }
      return Math.min(10, Math.max(4, Math.round(parsed)));
    },

    safePeriod(value) {
      const parsed = Number(value);
      if (!Number.isFinite(parsed) || parsed <= 0) {
        return 30;
      }
      return Math.min(90, Math.max(10, Math.round(parsed)));
    },

    safeAlgorithm(value) {
      const upper = (value || "").toUpperCase();
      return AVAILABLE_ALGORITHMS.includes(upper) ? upper : "SHA1";
    },
  },
});

app.mount("#app");
