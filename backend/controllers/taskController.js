const Task = require('../models/Task');

const getTasks = async (req, res) => {
    const tasks = await Task.find({}).populate('assignedTo', 'name email');
    res.json(tasks);
};

const createTask = async (req, res) => {
    const { title, description, priority, assignedTo } = req.body;

    const task = new Task({
        title,
        description,
        priority,
        assignedTo,
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
};

const updateTask = async (req, res) => {
    const { title, description, status, priority, assignedTo, projectProgress } = req.body;

    const task = await Task.findById(req.params.id);

    if (task) {
        task.title = title || task.title;
        task.description = description || task.description;
        task.status = status || task.status;
        task.priority = priority || task.priority;
        task.assignedTo = assignedTo || task.assignedTo;
        task.projectProgress = projectProgress || task.projectProgress;

        const updatedTask = await task.save();
        res.json(updatedTask);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
};

const deleteTask = async (req, res) => {
    const task = await Task.findById(req.params.id);

    if (task) {
        await Task.deleteOne({ _id: req.params.id });
        res.json({ message: 'Task removed' });
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
};

const getAnalytics = async (req, res) => {
    const totalTasks = await Task.countDocuments({});
    const completedTasks = await Task.countDocuments({ status: 'Completed' });
    const inProgressTasks = await Task.countDocuments({ status: 'In Progress' });
    const todoTasks = await Task.countDocuments({ status: 'Todo' });

    const avgProgress = await Task.aggregate([
        { $group: { _id: null, avg: { $avg: '$projectProgress' } } }
    ]);

    res.json({
        totalTasks,
        completedTasks,
        inProgressTasks,
        todoTasks,
        averageProgress: avgProgress[0] ? avgProgress[0].avg : 0
    });
};

module.exports = { getTasks, createTask, updateTask, deleteTask, getAnalytics };
