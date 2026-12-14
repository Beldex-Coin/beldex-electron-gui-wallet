// Shared master node contribution maths. Components using this mixin must
// expose `our_address` (the wallet's primary address) so reserved spots
// held by the open wallet are recognised.
const MAX_NUMBER_OF_CONTRIBUTORS = 4;

// atomic units -> BDX string with 4 decimals, rounded up / down so a filled
// amount never falls below a minimum or above a maximum
const ceilBdx = atomic => (Math.ceil(atomic / 1e5) / 1e4).toFixed(4);
const floorBdx = atomic => (Math.floor(atomic / 1e5) / 1e4).toFixed(4);

export default {
  methods: {
    // The open wallet's entry in node.contributors, if any.
    getOurContributor(node) {
      if (!node || !this.our_address) return undefined;
      return (node.contributors || []).find(
        c => c.address === this.our_address
      );
    },
    // Atomic amount the operator reserved for the open wallet that it has
    // not contributed yet. beldexd omits `reserved` when it equals `amount`.
    ourReservedRemaining(node) {
      const c = this.getOurContributor(node);
      if (!c) return 0;
      const reserved = typeof c.reserved === "number" ? c.reserved : c.amount;
      return Math.max(0, reserved - (c.amount || 0));
    },
    // Atomic amount not reserved by anyone, i.e. open to any wallet.
    openForContribution(node) {
      // beldexd only serialises `total_reserved` when it differs from
      // `total_contributed`; when it's omitted the two are equal.
      const reserved =
        typeof node.total_reserved === "number"
          ? node.total_reserved
          : node.total_contributed || 0;
      const openContributionRemaining =
        node.staking_requirement > reserved
          ? node.staking_requirement - reserved
          : 0;
      return openContributionRemaining;
    },
    // Atomic minimum the open wallet may contribute.
    getMinContributionAtomic(node) {
      if (node.funded) return 0;
      // a reserved spot must be filled at least up to the reserved amount
      const ourReserved = this.ourReservedRemaining(node);
      if (ourReserved > 0) return ourReserved;
      // already a contributor: any top-up of the open amount is fine
      if (this.getOurContributor(node)) return 0;
      // This is calculated in the same way it is calculated on the explorer.beldex.io site
      if (node.contributors.length >= MAX_NUMBER_OF_CONTRIBUTORS) return 0;
      return (
        this.openForContribution(node) /
        (MAX_NUMBER_OF_CONTRIBUTORS - node.contributors.length)
      );
    },
    // Atomic maximum the open wallet may contribute: our unfilled
    // reservation plus whatever nobody has reserved.
    getMaxContributionAtomic(node) {
      if (node.funded) return 0;
      const ourReserved = this.ourReservedRemaining(node);
      const isContributor = !!this.getOurContributor(node);
      // a new contributor needs a free contributor slot
      if (
        !isContributor &&
        node.contributors.length >= MAX_NUMBER_OF_CONTRIBUTORS
      ) {
        return 0;
      }
      return ourReserved + this.openForContribution(node);
    },
    getMinContribution(node) {
      return ceilBdx(this.getMinContributionAtomic(node));
    },
    getMaxContribution(node) {
      const maxContribution = floorBdx(this.getMaxContributionAtomic(node));
      const minContribution = this.getMinContribution(node);
      // On the last open slot (or a reserved spot with nothing else open) min
      // and max are the same atomic amount, so rounding max down would put it
      // below the minimum, which wallet-rpc rejects. wallet-rpc trims a stake
      // above the maximum down to it (check_stake_allowed), so use the
      // rounded-up minimum there.
      return Number(maxContribution) < Number(minContribution)
        ? minContribution
        : maxContribution;
    }
  }
};
