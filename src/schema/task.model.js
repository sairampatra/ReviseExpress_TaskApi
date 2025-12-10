import mongoose from "mongoose"
const taskSchema = new mongoose.Schema({
    title:{type:String ,required:true},
    description:{type:String , },
    status:{type:String ,default:"pending",enum:["pending","completed"]},
    priority:{type:String,default:"Low",enum:["Low","Medium","High"],}
},
{timestamps:true}
)

export const Task =mongoose.model("Task",taskSchema)