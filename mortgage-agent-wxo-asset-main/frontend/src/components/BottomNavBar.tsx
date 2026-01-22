import {
  BookOpenText,
  Calculator,
  User,
  LifeBuoy,
  HomeIcon,
} from "lucide-react";

const BottomNavBar = () => (
  <nav className="w-full border-t border-gray-200 bg-gray-800">
    <div className="flex justify-around items-center text-white py-2">
      <a className="flex flex-col items-center text-center text-xs opacity-70">
        <HomeIcon width={24} height={24} />
        <span>Accounts</span>
      </a>
      <a className="flex flex-col items-center text-center text-xs">
        <BookOpenText width={24} height={24} />
        <span>Guide</span>
      </a>
      <a className="flex flex-col items-center text-center text-xs opacity-70">
        <Calculator width={24} height={24} />
        <span>Tools</span>
      </a>
      <a className="flex flex-col items-center text-center text-xs opacity-70">
        <LifeBuoy width={24} height={24} />
        <span>Support</span>
      </a>
    </div>
  </nav>
);

export default BottomNavBar;
