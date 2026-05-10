import React from 'react';
import './Stats.css';

function Stats({ tasks, completedCount, totalTasks }) {
  const highPriority = tasks.filter(t => t.priority === 'high' && !t.completed).length;
  const mediumPriority = tasks.filter(t => t.priority === 'medium' && !t.completed).length;
  const lowPriority = tasks.filter(t => t.priority === 'low' && !t.completed).length;
  
  const productivityScore = totalTasks === 0 ? 0 : Math.floor((completedCount / totalTasks) * 100);
  
  return (
    <div className="stats-card">
      <h3 className="stats-title">Productivity Insights</h3>
      
      <div className="stat-item">
        <span className="stat-label">Productivity Score</span>
        <div className="stat-bar-container">
          <div className="stat-bar" style={{ width: `${productivityScore}%` }}></div>
        </div>
        <span className="stat-value">{productivityScore}%</span>
      </div>
      
      <div className="priority-stats">
        <h4>Pending by Priority</h4>
        <div className="priority-item">
          <span className="priority-dot high"></span>
          <span>High Priority</span>
          <span className="priority-count">{highPriority}</span>
        </div>
        <div className="priority-item">
          <span className="priority-dot medium"></span>
          <span>Medium Priority</span>
          <span className="priority-count">{mediumPriority}</span>
        </div>
        <div className="priority-item">
          <span className="priority-dot low"></span>
          <span>Low Priority</span>
          <span className="priority-count">{lowPriority}</span>
        </div>
      </div>
      
      <div className="quick-stats">
        <div className="quick-stat">
          <div className="quick-stat-number">{totalTasks}</div>
          <div className="quick-stat-label">Total Tasks</div>
        </div>
        <div className="quick-stat">
          <div className="quick-stat-number">{completedCount}</div>
          <div className="quick-stat-label">Completed</div>
        </div>
        <div className="quick-stat">
          <div className="quick-stat-number">{totalTasks - completedCount}</div>
          <div className="quick-stat-label">Remaining</div>
        </div>
      </div>
    </div>
  );
}

export default Stats;
