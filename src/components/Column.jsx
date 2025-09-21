import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import TaskCard from './TaskCard';
import AddTaskModal from './AddTaskModal';

const Column = ({ column }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const searchTerm = useSelector((state) => state.filter.searchTerm);

  const { setNodeRef } = useDroppable({
    id: column.id,
    data: {
      type: 'Column',
    }
  });

  const tasks = column?.tasks ?? [];

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const taskIds = filteredTasks.map(task => task.id);

  const getBorderColor = () => {
    switch(column?.id) {
      case 'todo': return 'border-t-purple-500';
      case 'on-progress': return 'border-t-orange-400';
      case 'done': return 'border-t-green-500';
      default: return 'border-t-gray-300';
    }
  };

  return (
    <div ref={setNodeRef} className={`bg-gray-100 rounded-lg p-4 flex flex-col border-t-4 ${getBorderColor()}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-gray-700">
          <span className="text-indigo-600 mr-2">&#9679;</span>
          {column?.title}
          <span className="ml-2 text-gray-400 bg-gray-200 rounded-full px-2 py-0.5 text-sm">{tasks.length}</span>
        </h2>
        <button onClick={() => setIsModalOpen(true)} className="text-gray-500 hover:text-gray-800 text-xl font-bold">+</button>
      </div>

      <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
        <div className="flex-grow space-y-4">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} columnId={column.id} />
          ))}
        </div>
      </SortableContext>

      {isModalOpen && <AddTaskModal columnId={column.id} onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};

export default Column;
