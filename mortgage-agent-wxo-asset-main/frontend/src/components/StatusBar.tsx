import { Wifi, Signal, Battery } from "lucide-react";

const StatusBar = () => (
  <header className="absolute top-0 left-0 right-0 z-10 px-8 pt-4 flex justify-between items-center text-gray-800">
    <span className="font-semibold text-sm">19:11</span>
    <div className="flex items-center space-x-1">
      <Wifi width={20} height={20} />
      <Signal width={20} height={20} />
      <Battery width={24} height={24} />
    </div>
  </header>
);

export default StatusBar;
