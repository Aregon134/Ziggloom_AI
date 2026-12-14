import { PortfolioCards } from "@/sections/PortfolioCards";

export function HomeWork() {
  return (
    <section
      className="zg-paper zg-feature"
      id="work"
      aria-label="Featured work"
    >
      <PortfolioCards featured />
    </section>
  );
}
