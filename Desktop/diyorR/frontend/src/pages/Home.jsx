import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function Home() {
  const { user, logout, loading } = useAuth();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    if (loading || !user) return;

    // Bazadagi xabarlarni yuklash
    const apiBase = import.meta.env.VITE_API_URL;
    // VITE_API_URL = http://localhost:5000/api
    // server.js dagi app.get('/api/messages') ga murojaat qilish uchun:
    // apiBase.replace('/api', '') + '/api/messages' yoki shunchaki to'g'ri URL
    
    // Eng xavfsiz yo'li: agar apiBase /api bilan tugasa, shunchaki /messages qo'shamiz
    const fetchUrl = apiBase.endsWith('/api') ? `${apiBase}/messages` : `${apiBase}/api/messages`;
    
    fetch(fetchUrl)
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setMessages(data);
        }
      })
      .catch(err => console.error('Xabarlarni yuklashda xatolik:', err));

    socket.on('receive_message', (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socket.on('message_deleted', (id) => {
      setMessages((prev) => prev.filter((msg) => (msg._id || msg.id) !== id));
    });

    return () => {
      socket.off('receive_message');
      socket.off('message_deleted');
    };
  }, [loading, user]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (message.trim() && user) {
      const msgData = {
        user: user.name,
        role: user.role,
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      socket.emit('send_message', msgData);
      setMessage('');
    }
  };

  const deleteMessage = (id) => {
    if (user?.role === 'admin') {
      socket.emit('delete_message', id);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-6">
        <div className="text-center max-w-3xl">
          <h1 className="text-6xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600 text-glow">
            Virtual Gem Chat
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Admin va Foydalanuvchi tizimi bilan xavfsiz muloqot qiling.
          </p>
          <div className="flex gap-6 justify-center">
            <Link to="/login" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg">
              Kirish
            </Link>
            <Link to="/register" className="border-2 border-blue-500 text-blue-400 hover:bg-blue-500/10 font-bold py-3 px-8 rounded-full text-lg">
              Ro'yxatdan o'tish
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-64px)] bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* Sidebar */}
      <div className="w-1/4 bg-white dark:bg-gray-800 border-r dark:border-gray-700 hidden md:flex flex-col">
        <div className="p-4 border-b dark:border-gray-700 bg-white dark:bg-gray-800 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-100">Profil</h2>
            <p className={`text-xs font-bold ${user.role === 'admin' ? 'text-red-500' : 'text-green-500'}`}>
              ● {user.role.toUpperCase()}
            </p>
          </div>
          <button 
            onClick={logout}
            className="text-gray-500 hover:text-red-500 transition-colors"
            title="Chiqish"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
        <div className="p-4">
          <p className="text-lg font-bold text-gray-800 dark:text-gray-100">{user.name}</p>
        </div>
      </div>

      {/* Main Chat */}
      <div className="flex-1 flex flex-col">
        <div className="p-4 bg-white dark:bg-gray-800 border-b dark:border-gray-700 flex justify-between items-center shadow-sm">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold mr-3 uppercase">
              {user.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold dark:text-gray-100">{user.name}</h2>
          </div>
          {user.role === 'admin' && (
            <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-3 py-1 rounded-full text-xs font-bold border border-red-200 dark:border-red-800">
              Admin Paneli Faol
            </span>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => {
            const isMe = msg.user === user.name;
            const isAdminMsg = msg.role === 'admin';
            const msgId = msg._id || msg.id;
            return (
              <div key={msgId} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`group relative max-w-xs md:max-w-md p-3 rounded-lg shadow-sm ${
                  isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 rounded-bl-none'
                } ${isAdminMsg && !isMe ? 'border-l-4 border-red-500' : ''}`}>
                  
                  {/* Admin Delete Button */}
                  {user.role === 'admin' && (
                    <button 
                      onClick={() => deleteMessage(msgId)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition shadow"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}

                  {/* Sender Name & Admin Badge */}
                  {(isAdminMsg || !isMe) && (
                    <p className={`text-xs font-bold mb-1 flex items-center gap-1 ${isAdminMsg ? 'text-red-500' : 'text-blue-600'}`}>
                      {msg.user} 
                      {isAdminMsg && (
                        <span className="bg-red-500 text-white text-[8px] px-1 py-0.5 rounded uppercase tracking-wider ml-1">
                          Admin
                        </span>
                      )}
                    </p>
                  )}
                  <p className="text-sm">{msg.text}</p>
                  <p className={`text-[9px] mt-1 text-right ${isMe ? 'text-blue-200' : 'text-gray-400 dark:text-gray-400'}`}>{msg.time}</p>
                </div>
              </div>
            );
          })}
        </div>

        <form onSubmit={sendMessage} className="p-4 bg-white dark:bg-gray-800 border-t dark:border-gray-700 flex gap-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Xabar yozing..."
            className="flex-1 border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-full px-4 py-2 focus:outline-none focus:border-blue-500"
          />
          <button type="submit" className="bg-blue-600 text-white rounded-full p-3 hover:bg-blue-700 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}
