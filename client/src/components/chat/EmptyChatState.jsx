import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Plus, Lock, Laptop, Home } from 'lucide-react';
import { useChat } from '../../context/ChatContext';

const EmptyChatState = () => {
  const { setIsNewChatModalOpen } = useChat();

  return (
    <div className="flex-1 h-full flex flex-col items-center justify-center p-6 bg-[#f0f2f5] dark:bg-[#222e35] text-center select-none transition-colors border-b-6 border-[#25d366]">
      <div className="max-w-md flex flex-col items-center">
        {/* Clean WhatsApp Style Graphic */}
        <div className="w-24 h-24 rounded-full bg-[#00a884]/10 dark:bg-[#00a884]/20 flex items-center justify-center mb-6 text-[#00a884]">
          <Laptop className="w-12 h-12" />
        </div>

        <h2 className="text-2xl font-light text-[#41525d] dark:text-[#e9edef] font-heading">
          Chattrix Web
        </h2>

        <p className="text-xs sm:text-sm text-[#667781] dark:text-[#8696a0] mt-2 leading-relaxed">
          Send and receive messages in real-time. Connect with friends and teammates instantly.
        </p>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setIsNewChatModalOpen(true)}
            type="button"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#008069] hover:bg-[#00a884] text-white shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Start New Chat</span>
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold bg-white dark:bg-[#111b21] hover:bg-slate-100 dark:hover:bg-slate-800 text-[#54656f] dark:text-[#aebac1] border border-black/5 dark:border-white/10 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Lock note at bottom */}
        <div className="mt-12 flex items-center justify-center gap-1.5 text-xs text-[#8696a0]">
          <Lock className="w-3.5 h-3.5 text-[#00a884]" />
          <span>End-to-end encrypted</span>
        </div>
      </div>
    </div>
  );
};

export default EmptyChatState;
