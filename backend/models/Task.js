const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:String,
    status:{
        type:String,
        enum:["todo","doing","done"],
        default:"todo"
    },
    dueDate:Date,
    priority:{
        type:String,
        enum:["low","medium","high"],
        default:"low"
    },
    boardId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Board"
    }
},{timestamps:true});

module.exports = mongoose.model("Task", taskSchema);