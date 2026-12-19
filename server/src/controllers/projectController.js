import Project from '../models/Project.js';
import Task from '../models/Task.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ archived: false }).sort({ updatedAt: -1 }).lean();
  const counts = await Task.aggregate([{ $group: { _id: '$project', total: { $sum: 1 }, done: { $sum: { $cond: [{ $eq: ['$status', 'done'] }, 1, 0] } } } }]);
  const byId = new Map(counts.map((x) => [String(x._id), x]));
  res.json({ success: true, data: projects.map((p) => ({ ...p, taskCount: byId.get(String(p._id))?.total || 0, completedCount: byId.get(String(p._id))?.done || 0 })) });
});

export const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create({ name: req.body.name, description: req.body.description, color: req.body.color });
  res.status(201).json({ success: true, data: project });
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, { $set: { name: req.body.name, description: req.body.description, color: req.body.color } }, { new: true, runValidators: true });
  if (!project) { res.status(404); throw new Error('Project not found'); }
  res.json({ success: true, data: project });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) { res.status(404); throw new Error('Project not found'); }
  await Task.deleteMany({ project: project._id });
  await project.deleteOne();
  res.json({ success: true, message: 'Project and its tasks deleted' });
});
