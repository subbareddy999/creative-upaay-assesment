import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm } from '../redux/slices/filterSlice';

const Header = () => {
  const dispatch = useDispatch();
  const searchTerm = useSelector((state) => state.filter.searchTerm);

  const handleFilterChange = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };
  return (
    <header className="p-6 bg-white border-b border-gray-200 flex items-center justify-between flex-wrap gap-4">
    <h1 className="text-2xl font-bold text-gray-800">Mobile App</h1>

    <div className="flex-grow max-w-xs">
      <input
        type="text"
        placeholder="Filter tasks..."
        value={searchTerm}
        onChange={handleFilterChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>

    <div className="flex items-center space-x-4">
      <button className="text-indigo-600 font-semibold">+ Invite</button>
        <div className="flex items-center -space-x-2">
          <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=1" alt="User 1" />
          <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=2" alt="User 2" />
          <img className="w-8 h-8 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=3" alt="User 3" />
          <div className="w-8 h-8 rounded-full border-2 border-white bg-red-200 flex items-center justify-center text-red-600 text-xs font-bold">
            +2
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
