import { PortfolioPage } from "@/components/portfolio/portfolio-page";
import { LocaleProvider } from "@/providers/locale-provider";

export default function Home() {
  return (
    <LocaleProvider>
      <PortfolioPage />
    </LocaleProvider>
  );
}
