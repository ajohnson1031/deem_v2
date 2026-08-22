export type WelcomePageKey = "cards" | "convert" | "cashout";

export type WelcomePage = {
  key: WelcomePageKey;
  title: string;
  body: string;
};

export type WelcomeModel = {
  pages: WelcomePage[];
  activeIndex: number;
  isLastPage: boolean;
  nextLabel: string;
  skipLabel: string;
};

const PAGES: WelcomePage[] = [
  {
    key: "cards",
    title: "Turn gift cards into cash",
    body: "Scan a card to check its balance — Deem handles the rest.",
  },
  {
    key: "convert",
    title: "Convert to XRP instantly",
    body: "Your card's value becomes XRP in your Deem wallet — see exactly what you'll get before you confirm.",
  },
  {
    key: "cashout",
    title: "Cash out to your bank",
    body: "Withdraw whenever you're ready — it lands in your linked bank account in 1–2 business days.",
  },
];

export function createWelcomeModel({ activeIndex }: { activeIndex: number }): WelcomeModel {
  const clampedIndex = Math.max(0, Math.min(activeIndex, PAGES.length - 1));
  const isLastPage = clampedIndex === PAGES.length - 1;

  return {
    pages: PAGES,
    activeIndex: clampedIndex,
    isLastPage,
    nextLabel: isLastPage ? "Get Started" : "Next",
    skipLabel: "Skip",
  };
}
