import React, { useState, useMemo } from 'react';
import { Search, MessageSquare, Users, X, Loader2, ArrowLeft } from 'lucide-react';
import Modal from '../common/Modal';
import Avatar from '../common/Avatar';
import StatusIndicator from '../common/StatusIndicator';
import { useChat } from '../../context/ChatContext';

const NewChatModal = () => {
  const {
    isNewChatModalOpen,
    setIsNewChatModalOpen,
    allUsers,
    loadingUsers,
    startNewChat,
    isUserOnline,
  } = useChat();

  const [search, setSearch] = useState('');
  const [startingChatWith, setStartingChatWith] = useState(null);

  const filteredUsers = useMemo(() => {
    return allUsers.filter((u) => {
      const name = `${u.firstname || ''} ${u.lastname || ''}`.toLowerCase();
      const email = (u.email || '').toLowerCase();
      return (
        name.includes(search.toLowerCase()) || email.includes(search.toLowerCase())
      );
    });
  }, [allUsers, search]);

  const handleStartChat = async (targetUserId) => {
    setStartingChatWith(targetUserId);
    await startNewChat(targetUserId);
    setStartingChatWith(null);
  };

  return (
    <Modal
      isOpen={isNewChatModalOpen}
      onClose={() => setIsNewChatModalOpen(false)}
      title="New chat"
      description="Select a contact to begin messaging"
      maxWidth="max-w-md"
    >
      <div className="space-y-3.5">
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#54656f] dark:text-[#aebac1]" />
          <input
            type="text"
            placeholder="Search name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#f0f2f5] dark:bg-[#202c33] border border-transparent focus:border-[#00a884] text-xs sm:text-sm text-[#111b21] dark:text-[#e9edef] placeholder:text-[#667781] dark:placeholder:text-[#8696a0] focus:outline-none"
          />
        </div>

        {/* Users List */}
        <div className="max-h-72 overflow-y-auto divide-y divide-[#e9edef] dark:divide-[#222e35]">
          {loadingUsers ? (
            <div className="py-8 flex flex-col items-center justify-center text-[#667781] dark:text-[#8696a0]">
              <Loader2 className="w-5 h-5 animate-spin text-[#00a884] mb-2" />
              <span className="text-xs">Loading contacts...</span>
            </div>
          ) : filteredUsers.length > 0 ? (
            filteredUsers.map((u) => {
              const fullName = `${u.firstname || ''} ${u.lastname || ''}`.trim() || u.email;
              const isOnline = isUserOnline(u._id);
              const isStarting = startingChatWith === u._id;

              return (
                <div
                  key={u._id}
                  className="py-2.5 px-2 flex items-center justify-between gap-3 hover:bg-[#f0f2f5] dark:hover:bg-[#202c33] transition-colors rounded-xl"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar
                      name={fullName}
                      src={u.profilepic}
                      size="md"
                      isOnline={isOnline}
                      showStatus={true}
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-semibold text-[#111b21] dark:text-[#e9edef] truncate">
                        {fullName}
                      </h4>
                      <p className="text-xs text-[#667781] dark:text-[#8696a0] truncate">
                        {u.email}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleStartChat(u._id)}
                    disabled={isStarting}
                    type="button"
                    className="flex-shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-[#008069] hover:bg-[#00a884] text-white shadow-xs active:scale-95 transition-all disabled:opacity-50"
                  >
                    {isStarting ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <MessageSquare className="w-3.5 h-3.5" />
                    )}
                    <span>Chat</span>
                  </button>
                </div>
              );
            })
          ) : (
            <div className="py-8 text-center text-[#667781] dark:text-[#8696a0]">
              <Users className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-xs font-medium">No contacts found</p>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default NewChatModal;
