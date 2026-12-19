import React from 'react';
import { CalendarDays, Trash2, Check } from 'lucide-react';
const labels = { todo: 'To do', 'in-progress': 'In progress', done: 'Completed' };
export default function TaskCard({ task, onStatus, onDelete }) {
  return <article className="task-card"><div className="task-top"><span className={`priority-dot ${task.priority}`}/><span className={`priority-label ${task.priority}`}>{task.priority} priority</span><button className="icon-btn danger-hover" title="Delete task" onClick={() => onDelete(task._id)}><Trash2 size={15}/></button></div><h3>{task.title}</h3>{task.description && <p className="task-description">{task.description}</p>}<div className="task-meta"><span className="project-tag"><i style={{background: task.project?.color || '#7667f5'}}/>{task.project?.name || 'Project'}</span>{task.dueDate && <span><CalendarDays size={13}/> {new Date(task.dueDate).toLocaleDateString()}</span>}</div><div className="task-bottom"><select aria-label="Task status" value={task.status} onChange={e => onStatus(task._id, e.target.value)}><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Completed</option></select>{task.status !== 'done' && <button className="complete-btn" onClick={() => onStatus(task._id, 'done')}><Check size={14}/> Complete</button>}</div></article>;
}
export { labels };
