import React, { useEffect, useState } from 'react';
import { ChatState } from '../context/ChatProvider';
import { useAuth } from '../hooks/useAuth';
import api from '../api/api';
import ScrollableChat from './ScrollableChat';
import io from 'socket.io-client';
import { Send, ArrowLeft, Loader2 } from 'lucide-react';

const ENDPOINT = import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace('/api', '') : 'http://localhost:5000';
let socket, selectedChatCompare;

const ChatBox = ({ fetchAgain, setFetchAgain }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [newMessage, setNewMessage] = useState('');
  const [socketConnected, setSocketConnected] = useState(false);
  const [typing, setTyping] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const { selectedChat, setSelectedChat, notification, setNotification } = ChatState();
  const { user } = useAuth();

  const getSenderName = (chat) => {
    if (chat.isGroupChat) return chat.chatName;
    const sender = chat.users.find(u => u._id !== user._id);
    return sender ? sender.name : 'Unknown';
  };

  const markAsRead = async () => {
    if (!selectedChat) return;
    try {
      await api.put(`/message/read/${selectedChat._id}`);
      socket.emit('message read', { chatId: selectedChat._id, userId: user._id });
      setNotification(notification.filter((n) => n.chat?._id !== selectedChat._id));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchMessages = async () => {
    if (!selectedChat) return;
    try {
      setLoading(true);
      const { data } = await api.get(`/message/${selectedChat._id}`);
      setMessages(data);
      setLoading(false);
      socket.emit('join chat', selectedChat._id);
      markAsRead();
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (newMessage.trim() && selectedChat) {
      socket.emit('stop typing', selectedChat._id);
      try {
        const { data } = await api.post('/message', {
          content: newMessage,
          chatId: selectedChat._id,
        });
        setNewMessage('');
        socket.emit('new message', data);
        setMessages([...messages, data]);
        setFetchAgain(!fetchAgain);
      } catch (error) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    socket = io(ENDPOINT);
    if(user) {
      socket.emit('setup', user);
      socket.on('connected', () => setSocketConnected(true));
      socket.on('typing', () => setIsTyping(true));
      socket.on('stop typing', () => setIsTyping(false));
    }
  }, [user]);

  useEffect(() => {
    fetchMessages();
    selectedChatCompare = selectedChat;
    // eslint-disable-next-line
  }, [selectedChat]);

  useEffect(() => {
    socket.on('message recieved', (newMessageRecieved) => {
      if (!selectedChatCompare || selectedChatCompare._id !== newMessageRecieved.chat._id) {
        if (!notification.includes(newMessageRecieved)) {
          setNotification([newMessageRecieved, ...notification]);
          setFetchAgain(!fetchAgain);
        }
      } else {
        setMessages([...messages, newMessageRecieved]);
        markAsRead();
      }
    });

    socket.on('message read', (data) => {
      if (selectedChatCompare && selectedChatCompare._id === data.chatId) {
        setMessages((prev) =>
          prev.map((m) => {
            if (!m.readBy.includes(data.userId)) {
              return { ...m, readBy: [...m.readBy, data.userId] };
            }
            return m;
          })
        );
      }
    });

    return () => {
      socket.off('message recieved');
      socket.off('message read');
    };
  });

  const typingHandler = (e) => {
    setNewMessage(e.target.value);

    if (!socketConnected) return;

    if (!typing) {
      setTyping(true);
      socket.emit('typing', selectedChat._id);
    }
    
    let lastTypingTime = new Date().getTime();
    var timerLength = 3000;
    setTimeout(() => {
      var timeNow = new Date().getTime();
      var timeDiff = timeNow - lastTypingTime;
      if (timeDiff >= timerLength && typing) {
        socket.emit('stop typing', selectedChat._id);
        setTyping(false);
      }
    }, timerLength);
  };

  return (
    <div className={`flex flex-col flex-1 h-full bg-slate-50 dark:bg-gray-900 ${!selectedChat ? 'hidden md:flex' : 'flex'}`}>
      {selectedChat ? (
        <>
          <div className="px-4 py-3 bg-white dark:bg-gray-800 border-b dark:border-gray-700 shadow-sm flex items-center justify-between sticky top-0 z-10 w-full h-[64px]">
            <div className="flex items-center gap-3 w-full">
              <button
                className="md:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition"
                onClick={() => setSelectedChat(null)}
              >
                <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-300" />
              </button>
              
              <div className="h-10 w-10 min-w-10 bg-indigo-500 rounded-full flex justify-center items-center text-white font-bold uppercase shadow-sm">
                {getSenderName(selectedChat)[0]}
              </div>
              <div className="flex flex-col">
                 <h2 className="font-bold text-gray-800 dark:text-gray-100 leading-tight truncate max-w-[200px] sm:max-w-xs">{getSenderName(selectedChat)}</h2>
                 {isTyping && <span className="text-xs text-blue-500 animate-pulse font-medium">yozmoqda...</span>}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto w-full p-4 relative" style={{ height: 'calc(100vh - 128px)' }}>
            {loading ? (
              <div className="absolute inset-0 flex justify-center items-center bg-white/50 dark:bg-gray-900/50">
                <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
              </div>
            ) : (
               messages && messages.length > 0 ? (
                 <ScrollableChat messages={messages} />
               ) : (
                 <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500 italic">
                    Bu yerda hali xabarlar yo'q
                 </div>
               )
            )}
          </div>

          <form onSubmit={sendMessage} className="p-3 bg-white dark:bg-gray-800 border-t dark:border-gray-700 flex items-center gap-2 h-[64px]">
            <input
              type="text"
              className="flex-1 bg-gray-100 dark:bg-gray-700 border-none rounded-full px-5 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 dark:text-white transition shadow-inner"
              placeholder="Xabar yozing..."
              onChange={typingHandler}
              value={newMessage}
            />
            <button
              type="submit"
              disabled={!newMessage.trim()}
              className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition shadow-md flex items-center justify-center"
            >
              <Send className="h-5 w-5 ml-1" />
            </button>
          </form>
        </>
      ) : (
        <div className="flex items-center justify-center flex-1 text-center h-full flex-col">
            <div className="bg-gray-200 dark:bg-gray-800 p-8 rounded-full mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
            </div>
            <h1 className="text-3xl text-gray-400 dark:text-gray-500 font-bold max-w-sm px-6">
              Suhbatni boshlash uchun chatni tanlang.
            </h1>
        </div>
      )}
    </div>
  );
};

export default ChatBox;
