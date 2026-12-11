import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Video, Info, MoreVertical, Search, Home } from 'lucide-react';
import Avatar from '../common/Avatar';
import MessageItem from './MessageItem';
import MessageInput from './MessageInput';
import { formatDateDivider } from '../../utils/dateUtils';
import { useChat } from '../../context/ChatContext';
import toast from 'react-hot-toast';

const ChatArea = ({ onBackMobile }) => {
  const {
    activeChat,
    selectChat,
    messages,
    loadingMessages,
    getOtherMember,
    isUserOnline,
    typingUsers,
    isRightPanelOpen,
    setIsRightPanelOpen,
  } = useChat();

  const messagesEndRef = useRef(null);

  const otherMember = getOtherMember(activeChat);
  const isOnline = otherMember ? isUserOnline(otherMember._id) : false;
  const isTyping = activeChat ? typingUsers[activeChat._id] : null;

  const fullName = otherMember
    ? `${otherMember.firstname || ''} ${otherMember.lastname || ''}`.trim() || otherMember.email
    : 'Conversation';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 h-full flex flex-col relative transition-colors">
      {/* WhatsApp Header Bar */}
      <div className="h-16 px-4 bg-[#f0f2f5] dark:bg-[#202c33] border-b border-[#e9edef] dark:border-[#222e35] flex items-center justify-between z-10">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {/* Back button: Works on mobile AND allows closing active chat on desktop */}
          <button
            onClick={() => {
              if (onBackMobile) onBackMobile();
              selectChat(null);
            }}
            type="button"
            className="p-1.5 -ml-1 text-[#54656f] dark:text-[#aebac1] hover:text-[#111b21] dark:hover:text-white rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            title="Back to chat list"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
            type="button"
            className="flex items-center gap-3 text-left group min-w-0"
          >
            <Avatar
              name={fullName}
              src={otherMember?.profilepic}
              size="md"
              isOnline={isOnline}
              showStatus={true}
            />
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#111b21] dark:text-[#e9edef] truncate">
                {fullName}
              </h3>
              <p className="text-[11px] truncate">
                {isTyping ? (
                  <span className="text-[#00a884] font-semibold">typing...</span>
                ) : isOnline ? (
                  <span className="text-[#00a884] font-medium">online</span>
                ) : (
                  <span className="text-[#667781] dark:text-[#8696a0]">offline</span>
                )}
              </p>
            </div>
          </button>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1 text-[#54656f] dark:text-[#aebac1]">
          {/* Back to Home / Landing link */}
          <Link
            to="/"
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            title="Back to Landing page"
          >
            <Home className="w-5 h-5" />
          </Link>

          <button
            onClick={() => toast('Voice call feature coming soon!', { icon: '📞' })}
            type="button"
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            title="Voice call"
          >
            <Phone className="w-4 h-4" />
          </button>
          <button
            onClick={() => toast('Video call feature coming soon!', { icon: '📹' })}
            type="button"
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            title="Video call"
          >
            <Video className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsRightPanelOpen(!isRightPanelOpen)}
            type="button"
            className={`p-2 rounded-full transition-colors ${
              isRightPanelOpen
                ? 'bg-black/10 dark:bg-white/15 text-[#00a884]'
                : 'hover:bg-black/5 dark:hover:bg-white/10'
            }`}
            title="Contact Info"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* WhatsApp Chat Canvas Wallpaper */}
      <div className="flex-1 overflow-y-auto px-4 py-3 sm:px-8 space-y-1 whatsapp-chat-canvas-light dark:whatsapp-chat-canvas-dark">
        {loadingMessages ? (
          <div className="space-y-3 py-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`flex ${i % 2 === 0 ? 'justify-end' : 'justify-start'} animate-pulse`}
              >
                <div
                  className={`h-10 rounded-xl bg-slate-300/40 dark:bg-slate-700/40 ${
                    i % 2 === 0 ? 'w-48' : 'w-60'
                  }`}
                />
              </div>
            ))}
          </div>
        ) : messages.length > 0 ? (
          messages.map((msg, index) => {
            const prevMsg = messages[index - 1];
            const showDateDivider =
              !prevMsg ||
              new Date(msg.createdAt).toDateString() !==
                new Date(prevMsg.createdAt).toDateString();

            return (
              <React.Fragment key={msg._id || index}>
                {showDateDivider && (
                  <div className="flex items-center justify-center my-3">
                    <span className="px-3 py-1 rounded-lg bg-white/80 dark:bg-[#182229]/90 text-[#54656f] dark:text-[#8696a0] text-[11px] font-semibold uppercase tracking-wider shadow-2xs">
                      {formatDateDivider(msg.createdAt)}
                    </span>
                  </div>
                )}
                <MessageItem message={msg} otherMember={otherMember} />
              </React.Fragment>
            );
          })
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#667781] dark:text-[#8696a0]">
            <div className="p-3 rounded-2xl bg-white/80 dark:bg-[#202c33]/80 shadow-xs max-w-sm">
              <p className="text-xs font-semibold text-[#111b21] dark:text-[#e9edef]">
                🔒 Messages are end-to-end encrypted.
              </p>
              <p className="text-[11px] mt-1 text-[#667781] dark:text-[#8696a0]">
                No one outside of this chat can read them. Send a message to start chatting with {otherMember?.firstname || 'this contact'}.
              </p>
            </div>
          </div>
        )}

        {/* WhatsApp Typing Bubble */}
        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-[#667781] dark:text-[#8696a0] py-1">
            <div className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#202c33] shadow-xs flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00a884] animate-typing-1"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00a884] animate-typing-2"></span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00a884] animate-typing-3"></span>
            </div>
            <span className="text-[11px] italic">
              {otherMember?.firstname || 'Contact'} is typing...
            </span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* WhatsApp Style Bottom Input */}
      <MessageInput />
    </div>
  );
};

export default ChatArea;
