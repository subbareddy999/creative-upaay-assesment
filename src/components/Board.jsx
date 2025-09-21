import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { DndContext, closestCorners, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { moveTask } from '../redux/slices/tasksSlice';
import Column from './Column';

const Board = () => {
  const { columns, columnOrder } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    const activeId = active.id;
    const overId = over.id;

    if (activeId === overId) return;

    const sourceColumnId = active.data.current?.columnId;
    const destColumnId = over.data.current?.type === 'Column' ? over.id : over.data.current?.columnId;

    if (!sourceColumnId || !destColumnId) return;

    const sourceIndex = columns[sourceColumnId]?.tasks.findIndex(task => task.id === activeId);
    const destIndex = over.data.current?.type === 'Column'
      ? columns[destColumnId].tasks.length
      : columns[destColumnId]?.tasks.findIndex(task => task.id === overId);

    if (sourceIndex > -1 && destIndex > -1) {
      dispatch(moveTask({ sourceColumnId, destColumnId, sourceIndex, destIndex }));
    }
  };

  return (
    <DndContext
      onDragEnd={handleDragEnd}
      collisionDetection={closestCorners}
      sensors={sensors}
    >
      <div className="p-4 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {columnOrder.map((columnId) => {
          const column = columns[columnId];
          return <Column key={column.id} column={column} />;
        })}
      </div>
    </DndContext>
  );
};

export default Board;
