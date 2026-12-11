import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Plus, LogOut, Settings, Users, X, ArrowLeft, Home, MessageSquare } from 'lucide-react';
import Avatar from '../common/Avatar';
import ThemeToggle from '../common/ThemeToggle';
import ConversationItem from './ConversationItem';
import { useAuth } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const {
    chats,
    activeChat,
    selectChat,
    loadingChats,
    setIsNewChatModalOpen,
    setIsProfileModalOpen,
    getOtherMember,
    isUserOnline,
  } = useChat();

  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState('all');

  const filteredChats = useMemo(() => {
    return chats.filter((chat) => {
      const otherMember = getOtherMember(chat);
      const name = otherMember
        ? `${otherMember.firstname || ''} ${otherMember.lastname || ''}`.toLowerCase()
        : '';
      const email = otherMember?.email?.toLowerCase() || '';
      const matchesSearch =
        name.includes(searchQuery.toLowerCase()) || email.includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (filterTab === 'unread') {
        return (chat.unreadMessageCount || 0) > 0;
      }
      if (filterTab === 'online') {
        return otherMember ? isUserOnline(otherMember._id) : false;
      }
      return true;
    });
  }, [chats, searchQuery, filterTab, getOtherMember, isUserOnline]);

  const userFullName = `${user?.firstname || ''} ${user?.lastname || ''}`.trim() || user?.email || 'User';

  return (
    <aside className="w-full md:w-80 lg:w-[400px] h-full flex flex-col bg-white dark:bg-[#111b21] border-r border-[#e9edef] dark:border-[#222e35] flex-shrink-0 transition-colors">
      {/* WhatsApp Style Top Header Bar */}
      <div className="h-16 px-4 bg-[#f0f2f5] dark:bg-[#202c33] flex items-center justify-between border-b border-[#e9edef] dark:border-[#222e35]">
        {/* User profile with Avatar */}
        <button
          onClick={() => setIsProfileModalOpen(true)}
          type="button"
          className="flex items-center gap-2.5 p-1 -ml-1 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-left"
          title="Profile settings"
        >
          <Avatar
            name={userFullName}
            src={user?.profilepic}
            size="md"
            isOnline={true}
            showStatus={true}
          />
          <div className="min-w-0 max-w-[120px] sm:max-w-[150px]">
            <h3 className="text-sm font-bold text-[#111b21] dark:text-[#e9edef] truncate">
              {userFullName}
            </h3>
            <span className="text-[10px] text-[#00a884] font-semibold block -mt-0.5">
              Online
            </span>
          </div>
        </button>

        {/* Action icons */}
        <div className="flex items-center gap-1 text-[#54656f] dark:text-[#aebac1]">
          {/* Back to Home / Landing option */}
          <Link
            to="/"
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            title="Back to Landing Page"
          >
            <Home className="w-5 h-5" />
          </Link>

          {/* New Chat icon */}
          <button
            onClick={() => setIsNewChatModalOpen(true)}
            type="button"
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-[#00a884]"
            title="Start new chat"
          >
            <Plus className="w-5 h-5" />
          </button>

          <ThemeToggle className="hover:bg-black/5 dark:hover:bg-white/10" />

          {/* Settings */}
          <button
            onClick={() => setIsProfileModalOpen(true)}
            type="button"
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
            title="Settings"
          >
            <Settings className="w-5 h-5" />
          </button>

          {/* Logout */}
          <button
            onClick={logout}
            type="button"
            className="p-2 rounded-full hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-500 transition-colors"
            title="Log out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* WhatsApp Style Search and Filter Bar */}
      <div className="p-2.5 space-y-2 border-b border-[#e9edef] dark:border-[#222e35]">
        <div className="relative flex items-center">
          <div className="absolute left-3 text-[#54656f] dark:text-[#aebac1]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search or start a new chat"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 rounded-lg bg-[#f0f2f5] dark:bg-[#202c33] text-xs sm:text-sm text-[#111b21] dark:text-[#e9edef] placeholder:text-[#667781] dark:placeholder:text-[#8696a0] focus:outline-none focus:bg-white dark:focus:bg-[#111b21] border border-transparent focus:border-[#00a884] transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 text-[#54656f] dark:text-[#aebac1] hover:text-[#111b21]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Quick Filter Pills */}
        <div className="flex items-center gap-1.5 px-0.5">
          <button
            onClick={() => setFilterTab('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              filterTab === 'all'
                ? 'bg-[#00a884] text-white'
                : 'bg-[#f0f2f5] dark:bg-[#202c33] text-[#54656f] dark:text-[#aebac1] hover:bg-[#e4e7eb] dark:hover:bg-[#2a3942]'
            }`}
          >
            All ({chats.length})
          </button>
          <button
            onClick={() => setFilterTab('unread')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              filterTab === 'unread'
                ? 'bg-[#00a884] text-white'
                : 'bg-[#f0f2f5] dark:bg-[#202c33] text-[#54656f] dark:text-[#aebac1] hover:bg-[#e4e7eb] dark:hover:bg-[#2a3942]'
            }`}
          >
            Unread
          </button>
          <button
            onClick={() => setFilterTab('online')}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
              filterTab === 'online'
                ? 'bg-[#00a884] text-white'
                : 'bg-[#f0f2f5] dark:bg-[#202c33] text-[#54656f] dark:text-[#aebac1] hover:bg-[#e4e7eb] dark:hover:bg-[#2a3942]'
            }`}
          >
            Online
          </button>
        </div>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto divide-y divide-[#e9edef] dark:divide-[#222e35]">
        {loadingChats ? (
          <div className="p-4 space-y-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center gap-3 animate-pulse">
                <div className="w-12 h-12 rounded-full bg-slate-200 dark:bg-slate-800" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-28" />
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-44" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredChats.length > 0 ? (
          filteredChats.map((chat) => (
            <ConversationItem
              key={chat._id}
              chat={chat}
              isSelected={activeChat?._id === chat._id}
              onClick={() => selectChat(chat)}
            />
          ))
        ) : (
          <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-[#667781] dark:text-[#8696a0]">
            <div className="w-12 h-12 rounded-full bg-[#00a884]/10 text-[#00a884] flex items-center justify-center mb-3">
              <MessageSquare className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-[#111b21] dark:text-[#e9edef]">
              {searchQuery
                ? 'No matching chats found'
                : filterTab === 'unread'
                ? 'No unread messages'
                : 'No conversations yet'}
            </p>
            <p className="text-xs mt-1 max-w-[200px]">
              Tap the green + icon above to start your first chat!
            </p>
            <button
              onClick={() => setIsNewChatModalOpen(true)}
              type="button"
              className="mt-4 px-4 py-1.5 rounded-full text-xs font-bold bg-[#008069] text-white hover:bg-[#00a884] transition-colors"
            >
              Start New Chat
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
