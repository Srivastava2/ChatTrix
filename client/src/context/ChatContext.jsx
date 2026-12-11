import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { chatAPI, messageAPI, userAPI } from '../services/api';
import socketService from '../services/socket';
import { useAuth } from './AuthContext';
import { playMessageSound } from '../utils/soundUtils';
import toast from 'react-hot-toast';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();

  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [onlineUserIds, setOnlineUserIds] = useState(new Set());
  const [typingUsers, setTypingUsers] = useState({}); // chatId -> { userId, userName }

  const [loadingChats, setLoadingChats] = useState(false);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);

  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const [isNewChatModalOpen, setIsNewChatModalOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  const activeChatRef = useRef(activeChat);
  useEffect(() => {
    activeChatRef.current = activeChat;
  }, [activeChat]);

  // Load all conversations
  const fetchChats = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingChats(true);
    try {
      const res = await chatAPI.getAllChats();
      if (res.success && Array.isArray(res.data)) {
        setChats(res.data);
      }
    } catch (error) {
      console.error('Failed to load chats:', error.message);
    } finally {
      setLoadingChats(false);
    }
  }, [isAuthenticated]);

  // Load all users in the system
  const fetchAllUsers = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingUsers(true);
    try {
      const res = await userAPI.getAllUsers();
      if (res.success && Array.isArray(res.data)) {
        setAllUsers(res.data);
      }
    } catch (error) {
      console.error('Failed to load users:', error.message);
    } finally {
      setLoadingUsers(false);
    }
  }, [isAuthenticated]);

  // Initial data loading when user is authenticated
  useEffect(() => {
    if (isAuthenticated && user) {
      fetchChats();
      fetchAllUsers();
      socketService.connect(user._id);
      socketService.requestOnlineUsers();
    } else {
      setChats([]);
      setActiveChat(null);
      setMessages([]);
      setAllUsers([]);
      setOnlineUserIds(new Set());
    }
  }, [isAuthenticated, user, fetchChats, fetchAllUsers]);

  // Listen to Socket.IO events
  useEffect(() => {
    if (!isAuthenticated || !user) return;

    // Handle online users list
    const handleOnlineUsers = (userIds) => {
      setOnlineUserIds(new Set(userIds));
    };

    // Handle incoming real-time message
    const handleReceiveMessage = (incomingMsg) => {
      const currentActive = activeChatRef.current;
      const isFromMe = incomingMsg.sender?._id === user._id || incomingMsg.sender === user._id;

      // Play soft notification sound if not sent by me
      if (!isFromMe) {
        playMessageSound();
      }

      // If the message belongs to current open chat
      if (currentActive && String(incomingMsg.chatId) === String(currentActive._id)) {
        setMessages((prev) => {
          // Avoid duplicate messages
          if (prev.some((m) => m._id === incomingMsg._id)) return prev;
          return [...prev, incomingMsg];
        });

        // Clear unread on backend for open chat
        chatAPI.clearUnread(currentActive._id).catch(() => {});
      }

      // Update the chat in the sidebar list (move to top and update lastMessage)
      setChats((prevChats) => {
        let chatExists = false;
        const updated = prevChats.map((c) => {
          if (String(c._id) === String(incomingMsg.chatId)) {
            chatExists = true;
            const isCurrentlyActive = currentActive && String(currentActive._id) === String(c._id);
            return {
              ...c,
              lastMessage: incomingMsg,
              unreadMessageCount: isCurrentlyActive || isFromMe ? 0 : (c.unreadMessageCount || 0) + 1,
              updatedAt: new Date().toISOString(),
            };
          }
          return c;
        });

        if (chatExists) {
          // Sort with latest message on top
          return updated.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
        } else {
          // If a new conversation was started from someone else, reload chats
          fetchChats();
          return prevChats;
        }
      });
    };

    // Handle typing events
    const handleUserTyping = ({ chatId, userId, userName }) => {
      setTypingUsers((prev) => ({
        ...prev,
        [chatId]: { userId, userName },
      }));
    };

    const handleUserStopTyping = ({ chatId }) => {
      setTypingUsers((prev) => {
        const next = { ...prev };
        delete next[chatId];
        return next;
      });
    };

    socketService.on('online-users', handleOnlineUsers);
    socketService.on('receive-message', handleReceiveMessage);
    socketService.on('user-typing', handleUserTyping);
    socketService.on('user-stop-typing', handleUserStopTyping);

    return () => {
      socketService.off('online-users', handleOnlineUsers);
      socketService.off('receive-message', handleReceiveMessage);
      socketService.off('user-typing', handleUserTyping);
      socketService.off('user-stop-typing', handleUserStopTyping);
    };
  }, [isAuthenticated, user, fetchChats]);

  // Select and open a chat
  const selectChat = async (chat) => {
    if (activeChat && activeChat._id === chat._id) return;

    if (activeChat) {
      socketService.leaveRoom(activeChat._id);
    }

    setActiveChat(chat);
    socketService.joinRoom(chat._id);

    // Reset unread count locally and remotely
    setChats((prev) =>
      prev.map((c) => (c._id === chat._id ? { ...c, unreadMessageCount: 0 } : c))
    );
    chatAPI.clearUnread(chat._id).catch(() => {});

    // Fetch conversation message history
    setLoadingMessages(true);
    try {
      const res = await messageAPI.getAllMessages(chat._id);
      if (res.success && Array.isArray(res.data)) {
        setMessages(res.data);
      }
    } catch (error) {
      console.error('Failed to load messages:', error.message);
      toast.error('Could not load messages');
    } finally {
      setLoadingMessages(false);
    }
  };

  // Send a message in active chat
  const sendMessage = async (text) => {
    if (!activeChat || !text.trim() || !user) return;

    const payload = {
      chatId: activeChat._id,
      sender: user._id,
      text: text.trim(),
    };

    try {
      const res = await messageAPI.sendMessage(payload);
      if (res.success && res.data) {
        const savedMsg = res.data;
        // Emit via socket to all participants in this chat room
        socketService.sendMessage(savedMsg);

        // Optimistically update messages if not received through socket yet
        setMessages((prev) => {
          if (prev.some((m) => m._id === savedMsg._id)) return prev;
          return [...prev, savedMsg];
        });

        // Update last message in sidebar
        setChats((prevChats) => {
          const updated = prevChats.map((c) =>
            c._id === activeChat._id ? { ...c, lastMessage: savedMsg, updatedAt: new Date().toISOString() } : c
          );
          return updated.sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
        });

        return { success: true };
      }
    } catch (error) {
      toast.error('Failed to send message: ' + error.message);
      return { success: false, error: error.message };
    }
  };

  // Start or open a chat with a specific user
  const startNewChat = async (otherUserId) => {
    if (!user) return;
    try {
      const res = await chatAPI.createNewChat([user._id, otherUserId]);
      if (res.success && res.data) {
        const chatData = res.data;
        await fetchChats();
        selectChat(chatData);
        setIsNewChatModalOpen(false);
        return { success: true, chat: chatData };
      }
    } catch (error) {
      toast.error('Failed to start chat: ' + error.message);
      return { success: false, error: error.message };
    }
  };

  // Helper to get the other member in a 1-on-1 chat
  const getOtherMember = (chat) => {
    if (!chat || !chat.members || !user) return null;
    return chat.members.find((m) => m._id !== user._id) || chat.members[0];
  };

  // Check if a given userId is online
  const isUserOnline = (userId) => {
    if (!userId) return false;
    return onlineUserIds.has(String(userId));
  };

  return (
    <ChatContext.Provider
      value={{
        chats,
        activeChat,
        messages,
        allUsers,
        onlineUserIds,
        typingUsers,
        loadingChats,
        loadingMessages,
        loadingUsers,
        isRightPanelOpen,
        isNewChatModalOpen,
        isProfileModalOpen,
        setIsRightPanelOpen,
        setIsNewChatModalOpen,
        setIsProfileModalOpen,
        fetchChats,
        fetchAllUsers,
        selectChat,
        sendMessage,
        startNewChat,
        getOtherMember,
        isUserOnline,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};
