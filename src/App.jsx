import React, { useState, useEffect } from 'react';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import MoodMeter from './components/MoodMeter';
import Stats from './components/Stats';
import MotivationalQuote from './components/MotivationalQuote';
import SetupWizard from './components/SetupWizard';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('mads-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [characterConfig, setCharacterConfig] = useState(null);
  const [showSetup, setShowSetup] = useState(false);
  const [filter, setFilter] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  useEffect(() => {
    // Check if character config exists
    const savedConfig = localStorage.getItem('character-config');
    console.log('Loaded config from localStorage:', savedConfig);
    
    if (!savedConfig) {
      setShowSetup(true);
    } else {
      try {
        const parsedConfig = JSON.parse(savedConfig);
        console.log('Parsed config:', parsedConfig);
        setCharacterConfig(parsedConfig);
      } catch (error) {
        console.error('Error parsing config:', error);
        setShowSetup(true);
      }
    }
  }, []);

  const completedCount = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;
  const completionPercentage = totalTasks === 0 ? 0 : (completedCount / totalTasks) * 100;

  useEffect(() => {
    localStorage.setItem('mads-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text, priority = 'medium') => {
    if (text.trim()) {
      const newTask = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        priority: priority,
        createdAt: new Date().toISOString(),
        dueDate: null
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

  const updatePriority = (id, priority) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, priority: priority } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  const resetCharacter = () => {
    localStorage.removeItem('character-config');
    localStorage.removeItem('mads-tasks');
    window.location.reload();
  };

  const getFilteredTasks = () => {
    let filtered = [...tasks];
    
    if (filter === 'active') {
      filtered = filtered.filter(task => !task.completed);
    } else if (filter === 'completed') {
      filtered = filtered.filter(task => task.completed);
    }
    
    if (sortBy === 'date') {
      filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      filtered.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    } else if (sortBy === 'alphabet') {
      filtered.sort((a, b) => a.text.localeCompare(b.text));
    }
    
    return filtered;
  };

  const filteredTasks = getFilteredTasks();

  if (showSetup) {
    return <SetupWizard onComplete={(config) => {
      console.log('Setup complete with config:', config);
      setCharacterConfig(config);
      setShowSetup(false);
    }} />;
  }

  return (
    <div className="app">
      <div className="container">
        <div className="main-content">
          <header>
            <h1>
              <span className="title-icon">🎬</span>
              {characterConfig?.characterName || 'Mads Mikkelsen'}
              <span className="title-sub">Complete tasks to win admiration</span>
            </h1>
            <button onClick={resetCharacter} className="reset-btn">
              Switch Character
            </button>
          </header>
          
          <MotivationalQuote completionPercentage={completionPercentage} />
          
          <TodoInput onAdd={addTask} />
          
          <div className="controls-bar">
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Tasks
              </button>
              <button 
                className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                onClick={() => setFilter('active')}
              >
                Active
              </button>
              <button 
                className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                onClick={() => setFilter('completed')}
              >
                Completed
              </button>
            </div>
            
            <div className="sort-select">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="date">Sort by Date</option>
                <option value="priority">Sort by Priority</option>
                <option value="alphabet">Sort A-Z</option>
              </select>
            </div>
            
            {completedCount > 0 && (
              <button className="clear-btn" onClick={clearCompleted}>
                Clear Completed
              </button>
            )}
          </div>
          
          <TodoList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
            onUpdatePriority={updatePriority}
          />
          
          {totalTasks === 0 && (
            <div className="empty-state">
              <p>No tasks yet. Begin your journey.</p>
            </div>
          )}
        </div>
        
        <div className="sidebar">
          <MoodMeter 
            completionPercentage={completionPercentage} 
            totalTasks={totalTasks} 
            completedCount={completedCount}
            characterConfig={characterConfig}
          />
          <Stats 
            tasks={tasks}
            completedCount={completedCount}
            totalTasks={totalTasks}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
