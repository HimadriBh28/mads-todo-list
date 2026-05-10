import React, { useState, useEffect } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import MoodMeter from './components/MoodMeter';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('mads-tasks');
    return saved ? JSON.parse(saved) : [];
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const completionPercentage = totalTasks === 0 ? 0 : (completedCount / totalTasks) * 100;

  useEffect(() => {
    localStorage.setItem('mads-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    if (text.trim()) {
      const newTask = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString()
      };
      setTasks([...tasks, newTask]);
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    if (newText.trim()) {
      setTasks(tasks.map(task =>
        task.id === id ? { ...task, text: newText.trim() } : task
      ));
    }
  };

  return (
    <div className="app">
      <div className="container">
        <div className="main-content">
          <header>
            <h1>
              <span className="title-icon">🎬</span>
              Mads' To-Do List
              <span className="title-sub">Complete tasks to win his heart ❤️</span>
            </h1>
          </header>
          <TodoInput onAdd={addTask} />
          <TodoList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
          {totalTasks === 0 && (
            <div className="empty-state">
              <p>✨ No tasks yet. Add something to do! ✨</p>
            </div>
          )}
        </div>
        <MoodMeter completionPercentage={completionPercentage} totalTasks={totalTasks} completedCount={completedCount} />
      </div>
    </div>
  );
}

export default App;
