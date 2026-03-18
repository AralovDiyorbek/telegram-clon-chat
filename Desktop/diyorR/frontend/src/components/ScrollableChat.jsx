import React, { useRef, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Check, CheckCheck } from 'lucide-react';

const ScrollableChat = ({ messages }) => {
  const { user } = useAuth();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex flex-col space-y-2 py-2">
      {messages &&
        messages.map((m, i) => {
          const isMe = m.sender._id === user._id;
          return (
            <div key={m._id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[75%] px-4 py-2 shadow-sm relative group ${
                  isMe
                    ? 'bg-blue-600 text-white rounded-2xl rounded-tr-none'
                    : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white rounded-2xl rounded-tl-none border border-gray-100 dark:border-gray-600'
                }`}
              >
                {!isMe && (
                  <span className="text-xs font-bold text-indigo-500 dark:text-indigo-400 block mb-1">
                    {m.sender.name}
                  </span>
                )}
                <span className="text-[15px] leading-relaxed break-words">{m.content}</span>
                <span className={`text-[10px] block mt-1 text-right ${isMe ? 'text-blue-200' : 'text-gray-400'} flex items-center justify-end gap-1`}>
                  {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  {isMe && (
                    m.readBy && m.readBy.length > 0 ? (
                      <CheckCheck size={14} className="text-blue-200" />
                    ) : (
                      <Check size={14} className="text-blue-200 opacity-70" />
                    )
                  )}
                </span>
              </div>
            </div>
          );
        })}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default ScrollableChat;
