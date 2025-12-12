import { createTaskService, getStatsService, getAllTaskService, deleteTaskService, getTaskService, updateService } from "../service/taskService.js";

export const createTask = async (req, res, next) => {
    try {
        const { title, description, priority } = req.body;
        if (!title || !description) {
            return res.status(400).json({ success: false, message: "missing title or description" })
        }
        const task = await createTaskService(title, description, priority)
        return res.status(201).json({ success: true, task, message: "task created successfully" })



    } catch (error) {
        console.log("create task", error)
        // if (error.status) {
        //     return res.status(error.status).json({ success: false, message: error.message })
        // }
        // return res.status(500).json({ success: false, message: "internal serveer error in createTask" })
        next(error)
    }
}

export const getTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ success: false, message: "missing id" })
        }
        const task = await getTaskService(id)
        return res.status(201).json({ success: true, task, message: "task fetched successfully" })
    } catch (error) {
        console.log(" getTask", error)
        // if (error.status) {
        //     return res.status(error.status).json({ success: false, message: error.message })
        // }
        // return res.status(500).json({ success: false, message: "internal serveer error in createTask" })
        next(error)
    }
}

export const getAllTask = async (req, res, next) => {
    try {
        const { skip, limit } = req.query
        const task = await getAllTaskService(skip, limit)
        return res.status(201).json({ success: true, task, message: "task fetched successfully" })
    } catch (error) {
        console.log(" getAllTask", error)
        // if (error.status) {
        //     return res.status(error.status).json({ success: false, message: error.message })
        // }
        // return res.status(500).json({ success: false, message: "internal serveer error in getAllTask" })
        next(error)
    }
}

export const updateStatusOrPriority = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { status, priority } = req.body;
        if (!status || !priority) {
            return res.status(400).json({ success: false, message: "missing status or priority" })
        }
        const changedTask = await updateService(status, priority, id)
        return res.status(201).json({ success: true, changedTask, message: "task updated successfully" })
    } catch (error) {
        console.log(" update", error)
        // if (error.status) {
        //     return res.status(error.status).json({ success: false, message: error.message })
        // }
        // // In taskController.js catch block
        // if (error.name === "ValidationError") {
        //     return res.status(400).json({ success: false, message: error.message });
        // }
        // return res.status(500).json({ success: false, message: "internal serveer error in changeTask" })
        next(error)
    }
}

export const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;
        const task = await deleteTaskService(id)
        return res.status(201).json({ success: true, task, message: "task deleted successfully" })
    } catch (error) {
        // console.log(" getTask", error)
        // if (error.status) {
        //     return res.status(error.status).json({ success: false, message: error.message })
        // }
        // return res.status(500).json({ success: false, message: "internal serveer error in createTask" })
        next(error)

    }
}


export const getTaskStats = async (req, res, next) => {
    try {
        const stats = await getStatsService();
        // throw { status: 418 }
        return res.status(200).json({ success: true, stats, message: "Stats fetched successfully" });
    } catch (error) {
        console.log("getTaskStats", error);
        // return res.status(500).json({ success: false, message: "Internal server error" });
        next(error)
    }
}