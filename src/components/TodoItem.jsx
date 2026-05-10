import React, { useState } from 'react';
import { CheckCircle, Circle, Trash2, Edit2, Save, X } from 'lucide-react';
import './TodoItem.css';

function TodoItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const handleSave = () => {
    if (editText.trim() && editText !== task.text) {
      onEdit(task.id, editText);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`todo-item ${task.completed ? 'completed' : ''}`}>
      <button className="checkbox-btn" onClick={() => onToggle(task.id)}>
        {task.completed ? (
          <CheckCircle size={22} className="checked-icon" />
        ) : (
          <Circle size={22} className="unchecked-icon" />
        )}
      </button>
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          className="edit-input"
          autoFocus
        />
      ) : (
        <span className="task-text">{task.text}</span>
      )}
      
      <div className="task-actions">
        {!isEditing ? (
          <>
            <button className="action-btn edit-btn" onClick={() => setIsEditing(true)}>
              <Edit2 size={18} />
            </button>
            <button className="action-btn delete-btn" onClick={() => onDelete(task.id)}>
              <Trash2 size={18} />
            </button>
          </>
        ) : (
          <>
            <button className="action-btn save-btn" onClick={handleSave}>
              <Save size={18} />
            </button>
            <button className="action-btn cancel-btn" onClick={handleCancel}>
              <X size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default TodoItem;
