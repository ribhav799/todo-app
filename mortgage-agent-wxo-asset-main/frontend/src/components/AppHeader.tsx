import { ArrowLeft } from "lucide-react";

const AppHeader = () => (
  <div className="pt-16 pb-3 px-4 flex items-center border-b border-gray-200 bg-gray-50">
    <ArrowLeft width={24} height={24} className="text-gray-700" />
    <h1 className="text-lg font-semibold text-center flex-grow text-gray-800">
      Mortgage Guide
    </h1>
    <div className="w-6"></div>
  </div>
);

export default AppHeader;
