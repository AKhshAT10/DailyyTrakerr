import Task from '../models/task.model.js';
import mongoose from 'mongoose';


export const getTask = async (req,res) => {
    try{

        const task = await Task.find({});
        res.status(200).json({success:true,data:task});

    }catch(error){

        console.log("error in fetching tasks:",error.message);
        res.status(500).json({success:false,message:"server error"});
        
    }
};

export const createTask = async (req, res) => {
  try {
    const { name, time } = req.body;

    if (!name || !time) {
      return res.status(400).json({ success: false, message: "Name and time are required" });
    }

    const task = await Task.create({ name, time});

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (err) {
    console.error("Create Task Error:", err);
    res.status(500).json({ success: false, message: "Server error while creating task" });
  }
};



export const deleteTask = async (req,res) =>{
    const id = req.params.id;
    if (!id || !mongoose.Types.ObjectId.isValid(id.trim())) {
    return res.status(400).json({success:false,message:"Invalid ID Format"});
}


    try{
        const deletedTask = await Task.findByIdAndDelete(id);

        if(!deletedTask){

            return res.status(404).json({success:false,message:"Task not Found"});

        }

        res.status(200).json({success:true,message:"Task deleted",data:deletedTask});

    }catch(error){

        console.error("Error in delete:",error.message);
        res.status(500).json({success:false,message:"Server error"});

    }
};