const userModal = require("../models/UserModel");
//Read
const getWorklogs = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
        message: "List of Workout for Users",
        workout: user.worklogs
    })
}

//Create
const createWorklogs = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    const { exercise, date, notes, duration} = req.body;

    if (!exercise || !date || !notes || !duration) {
        return res.status(400).json({ message: "All field are required" });
    }

    const logs = user.worklogs.find(data => data.date === date);
    if (logs) {
        return res.status(400).json({ message: "Date is already exist" });
    }

    const newWorkLogs = {
        id: user.worklogs.length ? user.worklogs[user.worklogs.length - 1].id + 1 : 1,
        exercise, date, notes, duration
    };

    user.worklogs.push(newWorkLogs);

    res.status(201).json({
        message: "Worklogs registered successfully",
        worklogs: newWorkLogs
    });
};
//Update
const editWorklogs = (req,res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    const {exercise, date, notes, duration} = req.body
    const workoutid = parseInt(req.params.workoutid);
    const workoutEdit = user.worklogs.find(data => data.id === workoutid);
    if(workoutEdit){
            workoutEdit.exercise = exercise ?? workoutEdit.exercise;
            workoutEdit.date = date ?? workoutEdit.date;
            workoutEdit.notes = notes ?? workoutEdit.notes;
            workoutEdit.duration = notes ?? workoutEdit.duration;
            return res.status(200).json({
                message:"Updated Workout",
                updateLogs:workoutEdit
            })
    }
    else{
        return res.status(400).json({
            message:"Not Found"
        })
    }
}
//Delete
const deleteWorklogs = (req,res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    const workoutid = parseInt(req.params.workoutid);
    const index = user.worklogs.findIndex(data => data.id === workoutid);
    if(index != -1){
        const deletedWeighlogs = user.worklogs.splice(index,1)[0];
        return res.status(200).json({
            message:"Deleted Successfully",
            deletedWorkout:deletedWeighlogs
        })
    }
}
module.exports = { getWorklogs, createWorklogs,editWorklogs,deleteWorklogs }