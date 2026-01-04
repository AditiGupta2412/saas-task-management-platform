const mongoose = require('mongoose');

const taskSchema = mongoose.Schema(
    {
        title: { type: String, required: true },
        description: { type: String },
        status: { type: String, required: true, enum: ['Todo', 'In Progress', 'Completed'], default: 'Todo' },
        priority: { type: String, required: true, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
        assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        projectProgress: { type: Number, default: 0 },
    },
    { timestamps: true }
);

taskSchema.index({ assignedTo: 1 });
taskSchema.index({ status: 1 });

const Task = mongoose.model('Task', taskSchema);
module.exports = Task;
