import { createTask, getAllTask, deleteTaskById, getTaskById, getStats } from "../repository/taskRepo.js";

export const createTaskService = async (title, description, priority) => {
    try {
        const task = await createTask(title, description, priority)
        return task;

    } catch (error) {
        console.log(error)
        throw error
    }
}

export const getTaskService = async (id) => {
    try {

        const task = await getTaskById(id)
        return task;
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const updateService = async (status, priority, id) => {
    try {
        const task = await getTaskById(id)
        console.log(task)
        if (!task) {
            throw {
                status: 404,
                message: "task not found"
            }
        }
        if (status) task.status = status;
        if (priority) task.priority = priority;
        const updatedtask = await task.save()
        return updatedtask

    } catch (error) {
        console.log(error)
        throw error
    }
}

export const deleteTaskService = async (id) => {
    try {
        const task = await deleteTaskById(id)
        return task
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const getAllTaskService = async (skip, limit) => {
    try {
        const task = await getAllTask(skip, limit)
        return task
    } catch (error) {
        console.log(error)
        throw error
    }
}


export const getStatsService = async () => {
    try {
        const stats = await getStats();
        return stats;
    } catch (error) {
        console.log(error);
        throw error;
    }
}