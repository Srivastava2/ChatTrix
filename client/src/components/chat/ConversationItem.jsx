import React from 'react';
import { CheckCheck } from 'lucide-react';
import Avatar from '../common/Avatar';
import { formatChatTimestamp } from '../../utils/dateUtils';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';

const ConversationItem = ({ chat, isSelected, onClick }) => {
  const { user } = useAuth();
  const { getOtherMember, isUserOnline, typingUsers } = useChat();

  const otherMember = getOtherMember(chat);
  const isOnline = otherMember ? isUserOnline(otherMember._id) : false;
  const isTyping = typingUsers[chat._id];

  const fullName = otherMember
    ? `${otherMember.firstname || ''} ${otherMember.lastname || ''}`.trim() || otherMember.email
    : 'Conversation';

  const lastMsg = chat.lastMessage;
  const isLastMsgFromMe = lastMsg?.sender === user?._id || lastMsg?.sender?._id === user?._id;
  const lastMsgText = isTyping ? 'typing...' : lastMsg?.text || 'Tap to chat';

  const unreadCount = chat.unreadMessageCount || 0;

  return (
    <button
      onClick={onClick}
      type="button"
      className={`w-full px-3.5 py-3 flex items-center gap-3 text-left transition-colors relative ${
        isSelected
          ? 'bg-[#f0f2f5] dark:bg-[#2a3942]'
          : 'hover:bg-[#f5f6f6] dark:hover:bg-[#202c33]'
      }`}
    >
      {/* Avatar */}
      <Avatar
        name={fullName}
        src={otherMember?.profilepic}
        size="md"
        isOnline={isOnline}
        showStatus={true}
      />

      {/* Info Container */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-1 mb-0.5">
          <h4 className="text-sm font-semibold text-[#111b21] dark:text-[#e9edef] truncate">
            {fullName}
          </h4>
          {lastMsg?.createdAt && (
            <span
              className={`text-[11px] font-normal flex-shrink-0 ${
                unreadCount > 0
                  ? 'text-[#00a884] font-semibold'
                  : 'text-[#667781] dark:text-[#8696a0]'
              }`}
            >
              {formatChatTimestamp(lastMsg.createdAt)}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 min-w-0 text-xs">
            {isLastMsgFromMe && !isTyping && (
              <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb] flex-shrink-0" />
            )}
            <p
              className={`truncate ${
                isTyping
                  ? 'text-[#00a884] font-semibold italic'
                  : unreadCount > 0
                  ? 'font-bold text-[#111b21] dark:text-white'
                  : 'text-[#667781] dark:text-[#8696a0]'
              }`}
            >
              {lastMsgText}
            </p>
          </div>

          {unreadCount > 0 && (
            <span className="flex-shrink-0 min-w-5 h-5 px-1.5 rounded-full bg-[#25d366] text-[#111b21] text-[11px] font-extrabold flex items-center justify-center">
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};

export default ConversationItem;
