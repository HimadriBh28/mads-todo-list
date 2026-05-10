import React from 'react';
import TodoItem from './TodoItem';
import './TodoList.css';

function TodoList({ tasks, onToggle, onDelete, onEdit, onUpdatePriority }) {
  if (tasks.length === 0) return null;

  return (
    <div className="todo-list">
      {tasks.map(task => (
        <TodoItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onUpdatePriority={onUpdatePriority}
        />
      ))}
    </div>
  );
}

export default TodoList;
