import React from 'react';
import Sidebar from '../components/chat/Sidebar';
import ChatArea from '../components/chat/ChatArea';
import EmptyChatState from '../components/chat/EmptyChatState';
import ContactInfoPanel from '../components/chat/ContactInfoPanel';
import NewChatModal from '../components/chat/NewChatModal';
import ProfileModal from '../components/chat/ProfileModal';
import { useChat } from '../context/ChatContext';

const ChatPage = () => {
  const {
    activeChat,
    selectChat,
    isProfileModalOpen,
    setIsProfileModalOpen,
  } = useChat();

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[#f0f2f5] dark:bg-[#0c1317] text-[#111b21] dark:text-[#e9edef] transition-colors">
      {/* 
        Responsive layout:
        On mobile (hidden md:flex):
        If activeChat is selected, hide sidebar and show ChatArea.
        If activeChat is null, show sidebar.
      */}
      <div
        className={`${
          activeChat ? 'hidden md:flex' : 'flex'
        } w-full md:w-auto h-full flex-shrink-0`}
      >
        <Sidebar />
      </div>

      {/* Main central section */}
      <div
        className={`${
          !activeChat ? 'hidden md:flex' : 'flex'
        } flex-1 h-full flex flex-col min-w-0`}
      >
        {activeChat ? (
          <ChatArea onBackMobile={() => selectChat(null)} />
        ) : (
          <EmptyChatState />
        )}
      </div>

      {/* Collapsible right contact info panel */}
      <ContactInfoPanel />

      {/* Global Modals */}
      <NewChatModal />
      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
    </div>
  );
};

export default ChatPage;
