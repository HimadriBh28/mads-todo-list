import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';
import './TodoInput.css';

function TodoInput({ onAdd }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input);
      setInput('');
    }
  };

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new task... 📝"
        className="todo-input"
      />
      <button type="submit" className="add-btn">
        <PlusCircle size={22} />
        <span>Add Task</span>
      </button>
    </form>
  );
}

export default TodoInput;
