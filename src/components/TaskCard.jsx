import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import React from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, setTaskPriority } from '../redux/slices/tasksSlice';

const TaskCard = ({ task, columnId }) => {
  const dispatch = useDispatch();
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: task.id,
    data: {
      type: 'Task',
      columnId: columnId,
    }
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getPriorityClasses = (priority) => {
    switch(priority.toLowerCase()) {
      case 'high': return 'bg-red-200 border-red-500 text-red-700';
      case 'medium': return 'bg-yellow-200 border-yellow-500 text-yellow-700';
      case 'completed': return 'bg-green-200 border-green-500 text-green-700';
      default: return 'bg-orange-200 border-orange-500 text-orange-700';
    }
  };

  const handleDelete = () => {
    dispatch(deleteTask({ columnId, taskId: task.id }));
  };

  const handlePriorityChange = (e) => {
    dispatch(setTaskPriority({ columnId, taskId: task.id, priority: e.target.value }));
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="bg-white p-4 rounded-lg shadow-sm border border-gray-200"
    >
      <div className="flex justify-between items-start mb-2">
        <select
          value={task.priority}
          onChange={handlePriorityChange}
          onClick={(e) => e.stopPropagation()}
          className={`w-fit px-2 py-1 text-xs font-semibold rounded-md border appearance-none focus:outline-none cursor-pointer ${getPriorityClasses(task.priority)}`}
        >
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          {task.priority === 'Completed' && <option value="Completed">Completed</option>}
        </select>

        <button
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-500 font-bold"
        >
          &#x2715;
        </button>
      </div>

      <div {...listeners} className="cursor-grab">
        <h3 className="font-bold text-lg text-gray-800">{task.title}</h3>
        <p className="text-sm text-gray-500 mt-1">{task.description}</p>

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center -space-x-2">
            <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=4" alt="User 4" />
            <img className="w-6 h-6 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=5" alt="User 5" />
          </div>
          <div className="text-sm text-gray-500 flex items-center space-x-4">
            <span>&#128172; {task.comments} comments</span>
            <span>&#128206; {task.files} files</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
