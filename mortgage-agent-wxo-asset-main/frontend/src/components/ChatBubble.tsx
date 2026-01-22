import { MessageSquare } from "lucide-react";
import React, { useState, useRef, MouseEvent, useEffect } from "react";

interface ChatBubbleProps {
  onClick: () => void;
  minimized?: boolean;
}

const ChatBubble: React.FC<ChatBubbleProps> = ({ onClick, minimized }) => {
  const [position, setPosition] = useState({ x: 24, y: 80 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, initialX: 0, initialY: 0 });
  const bubbleRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      initialX: position.x,
      initialY: position.y,
    };
    e.preventDefault();
  };

  const handleMouseUp = (e: globalThis.MouseEvent) => {
    const wasDragging = isDragging;
    setIsDragging(false);

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    if (wasDragging && Math.abs(dx) < 5 && Math.abs(dy) < 5) {
      onClick();
    }
  };

  const handleMouseMove = (e: globalThis.MouseEvent) => {
    if (!isDragging || !bubbleRef.current) return;

    const dx = e.clientX - dragStartRef.current.x;
    let newX = dragStartRef.current.initialX - dx;

    const parent = bubbleRef.current.parentElement;
    if (parent) {
      const bubbleWidth = bubbleRef.current.offsetWidth;
      const parentWidth = parent.offsetWidth;
      const maxX = parentWidth - bubbleWidth;

      // Clamp the position to stay within the parent's bounds
      newX = Math.max(0, Math.min(newX, maxX));
    }

    setPosition((pos) => ({
      x: newX,
      y: pos.y, // Keep vertical position fixed
    }));
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    } else {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  if (minimized) {
    return (
      <div
        ref={bubbleRef}
        className="chat-bubble-minimized absolute w-16 h-16 rounded-full shadow-lg bg-gray-800 cursor-pointer hover:bg-gray-900 transition-colors flex items-center justify-center"
        style={{ bottom: `${position.y}px`, right: `${position.x}px` }}
        onMouseDown={handleMouseDown}
        onClick={(e) => {
          if (isDragging) {
            e.stopPropagation();
          }
        }}
      >
        <MessageSquare className="text-white" width={32} height={32} />
      </div>
    );
  }

  return (
    <div
      className="chat-bubble absolute bottom-22 right-6 w-64 p-3 rounded-lg shadow-lg bg-gray-800 cursor-pointer hover:bg-gray-900 transition-colors"
      onClick={onClick}
    >
      <div className="flex items-center space-x-3">
        <div className="bg-white p-2 rounded-full">
          <MessageSquare className="text-gray-800" width={24} height={24} />
        </div>
        <p className="text-white text-sm">
          Interested in Mortgages? Let's chat, to find out more
        </p>
      </div>
      <div
        className="absolute -bottom-2 right-6 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-t-8"
        style={{ borderTop: "8px solid #1f2937" }}
      ></div>
    </div>
  );
};

export default ChatBubble;
