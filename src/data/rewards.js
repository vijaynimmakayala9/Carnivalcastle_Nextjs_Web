// Local, fictional accounts only. No authentication or real reward ledger.
export const rewardConfig = {
  earnRate: 0.05,
  rupeesPerPoint: 1,
  minRedeem: 1,
  maxRedeem: 500,
  minimumCompletedBookings: 1,
  referralWithCoupon: true,
  referralWithRewards: true,
};
export const previewAccounts = [
  {
    id: "new",
    name: "First-time guest",
    points: 0,
    completed: 0,
    referral: "CASTLE-NEW",
  },
  {
    id: "returning",
    name: "Returning guest",
    points: 500,
    completed: 1,
    referral: "CASTLE-RETURN",
  },
];
