import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile, Paperclip, X } from 'lucide-react';
import socketService from '../../services/socket';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';

const QUICK_EMOJIS = ['👋', '👍', '❤️', '🔥', '🎉', '😊', '😂', '🚀', '✨', '👏', '🙏', '🙌'];

const MessageInput = () => {
  const { user } = useAuth();
  const { activeChat, sendMessage } = useChat();

  const [text, setText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const textareaRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [activeChat?._id]);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setText(val);

    if (!activeChat || !user) return;

    socketService.emitTyping(activeChat._id, user._id, user.firstname);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socketService.emitStopTyping(activeChat._id, user._id);
    }, 2000);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = async () => {
    if (!text.trim() || isSending || !activeChat) return;

    const messageText = text.trim();
    setText('');
    setIsSending(true);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    socketService.emitStopTyping(activeChat._id, user._id);

    await sendMessage(messageText);
    setIsSending(false);

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.focus();
    }
  };

  const addEmoji = (emoji) => {
    setText((prev) => prev + emoji);
    setShowEmojiPicker(false);
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  };

  return (
    <div className="relative px-3 py-2.5 bg-[#f0f2f5] dark:bg-[#202c33] border-t border-[#e9edef] dark:border-[#222e35] transition-colors flex items-center gap-2">
      {/* Emoji Quick Picker */}
      {showEmojiPicker && (
        <div className="absolute bottom-full mb-2 left-3 z-30 p-2.5 bg-white dark:bg-[#202c33] border border-black/10 dark:border-white/10 rounded-2xl shadow-xl flex items-center gap-1.5 animate-in fade-in duration-150">
          {QUICK_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => addEmoji(emoji)}
              className="p-1.5 hover:bg-black/5 dark:hover:bg-white/10 rounded-lg text-lg transition-transform hover:scale-125"
            >
              {emoji}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowEmojiPicker(false)}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg ml-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Action icons */}
      <div className="flex items-center text-[#54656f] dark:text-[#aebac1]">
        <button
          type="button"
          onClick={() => setShowEmojiPicker(!showEmojiPicker)}
          className="p-2 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
          title="Add Emoji"
        >
          <Smile className="w-5 h-5" />
        </button>
      </div>

      {/* Input Field */}
      <div className="flex-1 bg-white dark:bg-[#2a3942] rounded-lg px-3.5 py-1.5 flex items-center shadow-xs">
        <textarea
          ref={textareaRef}
          rows={1}
          value={text}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="w-full bg-transparent text-sm text-[#111b21] dark:text-[#e9edef] placeholder:text-[#667781] dark:placeholder:text-[#8696a0] resize-none focus:outline-none max-h-24 leading-relaxed"
          style={{ height: 'auto' }}
          onInput={(e) => {
            e.target.style.height = 'auto';
            e.target.style.height = `${Math.min(e.target.scrollHeight, 96)}px`;
          }}
        />
      </div>

      {/* Send Button */}
      <button
        onClick={handleSend}
        disabled={!text.trim() || isSending}
        type="button"
        className="w-10 h-10 rounded-full bg-[#00a884] hover:bg-[#008069] text-white disabled:opacity-40 shadow-sm flex items-center justify-center transition-all flex-shrink-0"
        title="Send message"
      >
        <Send className="w-4 h-4" />
      </button>
    </div>
  );
};

export default MessageInput;
