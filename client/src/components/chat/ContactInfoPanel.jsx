import React, { useState } from 'react';
import { X, Mail, Calendar, Bell, Star, Shield, Trash2, CheckCircle2 } from 'lucide-react';
import Avatar from '../common/Avatar';
import StatusIndicator from '../common/StatusIndicator';
import { useChat } from '../../context/ChatContext';
import toast from 'react-hot-toast';

const ContactInfoPanel = () => {
  const { activeChat, getOtherMember, isUserOnline, isRightPanelOpen, setIsRightPanelOpen, messages } = useChat();

  const [isMuted, setIsMuted] = useState(false);
  const [isStarred, setIsStarred] = useState(false);

  if (!isRightPanelOpen || !activeChat) return null;

  const otherMember = getOtherMember(activeChat);
  const isOnline = otherMember ? isUserOnline(otherMember._id) : false;
  const fullName = otherMember
    ? `${otherMember.firstname || ''} ${otherMember.lastname || ''}`.trim() || otherMember.email
    : 'Contact Info';

  return (
    <div className="w-80 h-full bg-[#f0f2f5] dark:bg-[#111b21] border-l border-[#e9edef] dark:border-[#222e35] flex flex-col z-20 flex-shrink-0 animate-in slide-in-from-right duration-200 transition-colors">
      {/* Header */}
      <div className="h-16 px-4 bg-[#f0f2f5] dark:bg-[#202c33] border-b border-[#e9edef] dark:border-[#222e35] flex items-center justify-between">
        <h3 className="font-bold text-sm text-[#111b21] dark:text-[#e9edef]">
          Contact info
        </h3>
        <button
          onClick={() => setIsRightPanelOpen(false)}
          className="p-1.5 text-[#54656f] dark:text-[#aebac1] hover:text-[#111b21] dark:hover:text-white rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
          title="Close panel"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Profile Card */}
      <div className="p-6 bg-white dark:bg-[#111b21] flex flex-col items-center text-center border-b border-[#e9edef] dark:border-[#222e35]">
        <Avatar
          name={fullName}
          src={otherMember?.profilepic}
          size="xl"
          isOnline={isOnline}
          showStatus={true}
          className="mb-3"
        />
        <h4 className="text-base font-bold text-[#111b21] dark:text-[#e9edef]">
          {fullName}
        </h4>
        <p className="text-xs text-[#667781] dark:text-[#8696a0] mt-0.5">
          {otherMember?.email}
        </p>

        <div className="mt-3">
          <StatusIndicator isOnline={isOnline} showLabel={true} />
        </div>
      </div>

      {/* Info Rows */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="bg-white dark:bg-[#202c33] rounded-xl p-3.5 space-y-3 shadow-2xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#00a884]">
            About & Phone / Email
          </span>
          <div className="text-xs space-y-1">
            <span className="text-[#667781] dark:text-[#8696a0] block">Email</span>
            <p className="text-sm font-medium text-[#111b21] dark:text-[#e9edef] truncate">
              {otherMember?.email || 'N/A'}
            </p>
          </div>
          <div className="text-xs space-y-1">
            <span className="text-[#667781] dark:text-[#8696a0] block">Messages Exchanged</span>
            <p className="text-sm font-medium text-[#111b21] dark:text-[#e9edef]">
              {messages.length} messages
            </p>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white dark:bg-[#202c33] rounded-xl divide-y divide-[#e9edef] dark:divide-[#222e35] shadow-2xs text-xs">
          <button
            onClick={() => {
              setIsMuted(!isMuted);
              toast.success(isMuted ? 'Notifications unmuted' : 'Conversation muted');
            }}
            type="button"
            className="w-full flex items-center justify-between p-3.5 text-left text-[#111b21] dark:text-[#e9edef]"
          >
            <span>Mute notifications</span>
            <span className="text-[#00a884] font-semibold">{isMuted ? 'Yes' : 'No'}</span>
          </button>
          <button
            onClick={() => {
              setIsStarred(!isStarred);
              toast.success(isStarred ? 'Unstarred' : 'Starred as favorite');
            }}
            type="button"
            className="w-full flex items-center justify-between p-3.5 text-left text-[#111b21] dark:text-[#e9edef]"
          >
            <span>Starred messages</span>
            <span className="text-[#00a884] font-semibold">{isStarred ? 'Starred' : 'None'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoPanel;
