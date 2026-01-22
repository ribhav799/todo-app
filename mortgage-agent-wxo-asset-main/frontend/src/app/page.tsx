"use client";

import { useState, useEffect } from "react";
import StatusBar from "@/components/StatusBar";
import AppHeader from "@/components/AppHeader";
import MainContent from "@/components/MainContent";
import ChatBubble from "@/components/ChatBubble";
import ChatWindow from "@/components/ChatWindow";
import BottomNavBar from "@/components/BottomNavBar";
import { useAgent } from "@/hooks/useAgent";

export default function Home() {
  const [showChatBubble, setShowChatBubble] = useState(false);
  const [chatBubbleMinimized, setChatBubbleMinimized] = useState(false);
  const { isChatOpen, setIsChatOpen } = useAgent();

  const handleChatBubbleClick = () => {
    setIsChatOpen(true);
  };

  const handleChatClose = () => {
    setIsChatOpen(false);
    setChatBubbleMinimized(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowChatBubble(true);
    }, 3000); // Show chat bubble after 1 second

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="mobile-shell">
      <div className="w-full h-full bg-white flex flex-col">
        <StatusBar />
        <AppHeader />
        <MainContent />

        {showChatBubble && !isChatOpen && (
          <ChatBubble
            onClick={handleChatBubbleClick}
            minimized={chatBubbleMinimized}
          />
        )}

        <ChatWindow isOpen={isChatOpen} onClose={handleChatClose} />

        <BottomNavBar />
      </div>
    </div>
  );
}
