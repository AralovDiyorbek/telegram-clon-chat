import React from 'react';

const UserListItem = ({ user, handleFunction }) => {
  return (
    <div
      onClick={handleFunction}
      className="cursor-pointer px-4 py-3 flex items-center gap-3 hover:bg-gray-100 dark:hover:bg-gray-700 transition"
    >
      <div className="h-10 w-10 bg-indigo-500 rounded-full flex justify-center items-center text-white font-bold uppercase shadow-sm">
        {user.name[0]}
      </div>
      <div>
        <h4 className="font-semibold text-gray-800 dark:text-gray-200 leading-tight">{user.name}</h4>
        <p className="text-xs text-gray-500 dark:text-gray-400">
          Email: <span className="font-medium text-blue-500">{user.email}</span>
        </p>
      </div>
    </div>
  );
};

export default UserListItem;
