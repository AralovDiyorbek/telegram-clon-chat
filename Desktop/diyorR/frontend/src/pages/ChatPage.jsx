import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import Sidebar from '../components/Sidebar';
import ChatBox from '../components/ChatBox';

const ChatPage = () => {
  const { user } = useAuth();
  const [fetchAgain, setFetchAgain] = useState(false);

  return (
    <div className="w-full" style={{ height: 'calc(100vh - 64px)' }}>
      {user && (
        <div className="flex h-full w-full overflow-hidden">
          <Sidebar fetchAgain={fetchAgain} />
          <ChatBox fetchAgain={fetchAgain} setFetchAgain={setFetchAgain} />
        </div>
      )}
    </div>
  );
};

export default ChatPage;
