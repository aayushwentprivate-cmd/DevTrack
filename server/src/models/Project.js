import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Project name is required'], trim: true, minlength: 2, maxlength: 80 },
  description: { type: String, trim: true, maxlength: 500, default: '' },
  color: { type: String, default: '#7667f5', match: /^#[0-9A-Fa-f]{6}$/ },
  archived: { type: Boolean, default: false }
}, { timestamps: true });

projectSchema.virtual('taskCount', { ref: 'Task', localField: '_id', foreignField: 'project', count: true });
export default mongoose.model('Project', projectSchema);
