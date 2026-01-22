import { FileText } from "lucide-react";

const AgreementInPrinciple = () => (
  <div className="mt-4 mx-4 p-6 bg-white rounded-lg shadow-sm text-center">
    <h2 className="text-xl font-semibold text-gray-800">
      Get a Mortgage in Principle
    </h2>
    <p className="text-gray-600 mt-2 text-sm">
      See how much you could borrow to get started on your home-buying journey.
      This won't impact your credit score.
    </p>
    <div className="flex justify-center my-4">
      <FileText className="text-gray-600" width={48} height={48} />
    </div>
    <a className="text-sm font-semibold">Start your application</a>
  </div>
);

export default AgreementInPrinciple;
