import { Task } from "../schema/task.model.js"

export const createTask = async (title, description, priority) => {
    try {
        const task = await Task.create({ title, description, priority })
        return task;
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const getTaskById = async (id) => {
    try {
        const task = await Task.findById(id)
        return task;
    } catch (error) {
        throw error
    }
}

export const deleteTaskById = async (id) => {
    try {
        const task = await Task.findByIdAndDelete(id);
        return task
    } catch (error) {
        throw error
    }
}

export const getAllTask = async (skip, limit) => {
    try {
        const task = await Task.find().skip(skip).limit(limit)
        return task
    } catch (error) {
        throw error
    }
}

export const getStats = async () => {
    try {
        const stats = await Task.aggregate([{
            $group: {
                _id: null,
                totalTask: { $sum: 1 },
                compleated: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } },
                pending: { $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] } },

                highPriority: { $sum: { $cond: [{ $eq: ["$priority", "high"] }, 1, 0] } },
                mediumPriority: { $sum: { $cond: [{ $eq: ["$priority", "medium"] }, 1, 0] } },
                lowPriority: { $sum: { $cond: [{ $eq: ["$priority", "low"] }, 1, 0] } },
            }
        }])
        return stats
    } catch (error) {
        throw error
    }
}