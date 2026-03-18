import React, { useState, useEffect } from 'react';
import { ChatState } from '../context/ChatProvider';
import { useAuth } from '../hooks/useAuth';
import api from '../api/api';
import UserListItem from './UserListItem';
import { Search, Loader2, Plus, Users } from 'lucide-react';

const Sidebar = ({ fetchAgain }) => {
  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingChat, setLoadingChat] = useState(false);
  const { selectedChat, setSelectedChat, chats, setChats, notification, setNotification } = ChatState();
  const { user } = useAuth();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!search) {
      setSearchResult([]);
      return;
    }
    try {
      setLoading(true);
      const { data } = await api.get(`/user?search=${search}`);
      setLoading(false);
      setSearchResult(data);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  const accessChat = async (userId) => {
    try {
      setLoadingChat(true);
      const { data } = await api.post(`/chat`, { userId });
      if (!chats.find((c) => c._id === data._id)) setChats([data, ...chats]);
      setSelectedChat(data);
      setLoadingChat(false);
      setSearch('');
      setSearchResult([]);
    } catch (error) {
      console.error(error);
      setLoadingChat(false);
    }
  };

  const fetchChats = async () => {
    try {
      const { data } = await api.get('/chat');
      setChats(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchChats();
  }, [fetchAgain]);

  const getSenderName = (chat) => {
    if (chat.isGroupChat) return chat.chatName;
    const sender = chat.users.find(u => u._id !== user._id);
    return sender ? sender.name : 'Unknown';
  };

  return (
    <div className={`flex flex-col w-full md:w-1/3 bg-white dark:bg-gray-800 border-r dark:border-gray-700 h-full ${selectedChat ? 'hidden md:flex' : 'flex'}`}>
      <div className="p-4 border-b dark:border-gray-700">
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-700 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex justify-center p-4">
            <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
          </div>
        ) : searchResult?.length > 0 ? (
          <div>
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase">Search Results</div>
            {searchResult.map(user => (
              <UserListItem key={user._id} user={user} handleFunction={() => accessChat(user._id)} />
            ))}
          </div>
        ) : (
          <div>
            <div className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase flex justify-between items-center">
              Recent Chats
            </div>
            {chats?.map((chat) => (
              <div
                onClick={() => setSelectedChat(chat)}
                key={chat._id}
                className={`cursor-pointer px-4 py-3 border-b dark:border-gray-700 flex items-center gap-3 transition hover:bg-gray-50 dark:hover:bg-gray-700 ${
                  selectedChat === chat ? 'bg-blue-50 dark:bg-blue-900/40 border-l-4 border-l-blue-500' : 'border-l-4 border-l-transparent'
                }`}
              >
                <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg flex-shrink-0 shadow-md">
                   {chat.isGroupChat ? <Users size={20} /> : getSenderName(chat)[0].toUpperCase()}
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold text-gray-800 dark:text-white truncate">
                      {getSenderName(chat)}
                    </p>
                    {notification.filter((n) => n.chat._id === chat._id).length > 0 && (
                      <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        {notification.filter((n) => n.chat._id === chat._id).length}
                      </span>
                    )}
                  </div>
                  {chat.latestMessage && (
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate flex items-center gap-1">
                       <span className="font-semibold">{chat.latestMessage.sender.name}:</span>
                       {chat.latestMessage.content}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
