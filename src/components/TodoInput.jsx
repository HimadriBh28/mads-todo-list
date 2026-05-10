import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import './TodoInput.css';

function TodoInput({ onAdd }) {
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input, priority);
      setInput('');
      setPriority('medium');
    }
  };

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task..."
        className="todo-input"
      />
      <select 
        value={priority} 
        onChange={(e) => setPriority(e.target.value)}
        className="priority-select"
      >
        <option value="low">Low Priority</option>
        <option value="medium">Medium Priority</option>
        <option value="high">High Priority</option>
      </select>
      <button type="submit" className="add-btn">
        <PlusCircle size={20} />
        <span>Add Task</span>
      </button>
    </form>
  );
}

export default TodoInput;
