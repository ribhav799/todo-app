import { Calculator, PiggyBank } from "lucide-react";

const AffordabilityCalculator = () => (
  <div className="bg-white">
    <div className="p-6 flex items-start space-x-4 border-b border-gray-200">
      <Calculator className="text-gray-600" width={40} height={40} />
      <div className="flex-grow">
        <h2 className="font-semibold text-gray-800">
          Affordability Calculator
        </h2>
        <p className="text-gray-600 text-sm mt-1">
          Find out how much you can borrow and what your monthly payments might
          be.
        </p>
      </div>
    </div>
    <div className="p-6 flex items-start space-x-4">
      <PiggyBank className="text-gray-600" width={40} height={40} />
      <div className="flex-grow">
        <h2 className="font-semibold text-gray-800">Savings Planner</h2>
        <p className="text-gray-600 text-sm">
          Get tips on how to save for a deposit and reach your goals faster.
        </p>
      </div>
    </div>
  </div>
);

export default AffordabilityCalculator;
