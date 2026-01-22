import AffordabilityCalculator from "./AffordabilityCalculator";
import AgreementInPrinciple from "./AgreementInPrinciple";
import MortgageSteps from "./MortgageSteps";

const MainContent = () => (
  <main className="flex-grow overflow-y-auto bg-gray-50">
    <AffordabilityCalculator />
    <AgreementInPrinciple />
    <MortgageSteps />
  </main>
);

export default MainContent;
