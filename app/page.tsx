import HeaderHero from "./components/HeaderHero";
import OfferFaq from "./components/OfferFaq";
import PackExplorer from "./components/PackExplorer";
import PremiumStack from "./components/PremiumStack";
import WorkflowCollections from "./components/WorkflowCollections";

export default function Home() {
  return (
    <main className="page-shell">
      <HeaderHero />
      <WorkflowCollections />
      <PackExplorer />
      <PremiumStack />
      <OfferFaq />
    </main>
  );
}
