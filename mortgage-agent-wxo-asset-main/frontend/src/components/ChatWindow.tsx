interface ChatWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ isOpen, onClose }) => (
  <div
    id="chat-container"
    className={`absolute bottom-0 left-0 right-0 z-20 bg-white rounded-t-2xl shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.1)] transition-all duration-500 ease-in-out ${
      isOpen ? "h-7/8" : "h-0"
    }`}
  >
    <div className="flex flex-col h-full">
      {/* Chat Header */}
      <div className="bg-gray-800 text-white p-3 flex items-center justify-center rounded-t-2xl relative">
        <h3 className="font-semibold text-base w-full text-center">
          Mortgage Assistant
        </h3>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 text-2xl font-bold cursor-pointer absolute right-4 top-1/2 -translate-y-1/2"
        >
          &times;
        </button>
      </div>
      {/* Chat Content Area */}
      <div id="watson-chat-content" className="flex-1 overflow-y-auto">
        {/* wxo will render here */}
      </div>
    </div>
  </div>
);

export default ChatWindow;
