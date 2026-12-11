import React from 'react';
import { CheckCheck } from 'lucide-react';
import { formatMessageTime } from '../../utils/dateUtils';
import { useAuth } from '../../context/AuthContext';

const MessageItem = ({ message, otherMember }) => {
  const { user } = useAuth();

  const isFromMe =
    message.sender === user?._id || message.sender?._id === user?._id;

  return (
    <div className={`flex mb-1.5 ${isFromMe ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`relative max-w-[85%] sm:max-w-[70%] md:max-w-[60%] px-3 py-1.5 rounded-lg shadow-2xs break-words text-sm leading-relaxed ${
          isFromMe
            ? 'bubble-sent-light dark:bubble-sent-dark rounded-tr-none'
            : 'bubble-received-light dark:bubble-received-dark rounded-tl-none'
        }`}
      >
        {/* Message Content */}
        <p className="whitespace-pre-wrap select-text pr-14 text-[13.5px]">
          {message.text}
        </p>

        {/* Timestamp & Read Receipt (WhatsApp bottom right inside bubble) */}
        <div className="absolute right-2 bottom-1 flex items-center gap-1 select-none pointer-events-none text-[10px] text-[#667781] dark:text-[#8696a0]">
          <span>{formatMessageTime(message.createdAt)}</span>
          {isFromMe && (
            <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageItem;
