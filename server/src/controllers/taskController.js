import Task from '../models/Task.js';
import Project from '../models/Project.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getTasks = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.project) filter.project = req.query.project;
  if (req.query.status && req.query.status !== 'all') filter.status = req.query.status;
  if (req.query.priority && req.query.priority !== 'all') filter.priority = req.query.priority;
  if (req.query.search) filter.$text = { $search: req.query.search };
  const tasks = await Task.find(filter).populate('project', 'name color').sort({ updatedAt: -1 }).limit(250);
  res.json({ success: true, count: tasks.length, data: tasks });
});

export const createTask = asyncHandler(async (req, res) => {
  const { title, description, project, status, priority, dueDate } = req.body;
  if (!await Project.exists({ _id: project, archived: false })) { res.status(400); throw new Error('Select a valid, active project'); }
  const task = await Task.create({ title, description, project, status, priority, dueDate: dueDate || null });
  await task.populate('project', 'name color');
  res.status(201).json({ success: true, data: task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const allowed = ['title', 'description', 'status', 'priority', 'dueDate'];
  const changes = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  const task = await Task.findByIdAndUpdate(req.params.id, { $set: changes }, { new: true, runValidators: true }).populate('project', 'name color');
  if (!task) { res.status(404); throw new Error('Task not found'); }
  res.json({ success: true, data: task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) { res.status(404); throw new Error('Task not found'); }
  res.json({ success: true, message: 'Task deleted' });
});

export const getDashboard = asyncHandler(async (req, res) => {
  const [projects, total, statuses, priorities, upcoming] = await Promise.all([
    Project.countDocuments({ archived: false }), Task.countDocuments(),
    Task.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Task.aggregate([{ $group: { _id: '$priority', count: { $sum: 1 } } }]),
    Task.find({ dueDate: { $gte: new Date(), $ne: null }, status: { $ne: 'done' } }).populate('project', 'name').sort({ dueDate: 1 }).limit(5)
  ]);
  res.json({ success: true, data: { projects, totalTasks: total, statuses: Object.fromEntries(statuses.map(x => [x._id, x.count])), priorities: Object.fromEntries(priorities.map(x => [x._id, x.count])), upcoming } });
});
