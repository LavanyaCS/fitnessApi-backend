const userModal = require("../models/UserModel");
//Read
const getWeightlogs = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
        message: "List of Weight for Users",
        weightlog: user.weightlogs
    })
}

//Create
const createWeightlogs = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    const { weight, date, notes } = req.body;

    if (!weight || !date || !notes) {
        return res.status(400).json({ message: "All field are required" });
    }

    const logs = user.weightlogs.find(data => data.date === date);
    if (logs) {
        return res.status(400).json({ message: "Date is already exist" });
    }

    const newWeightLogs = {
        id: user.weightlogs.length ? user.weightlogs[user.weightlogs.length - 1].id + 1 : 1,
        weight,
        date,
        notes
    };

    user.weightlogs.push(newWeightLogs);

    res.status(201).json({
        message: "Weightlogs registered successfully",
        weightlogs: newWeightLogs
    });
};
//Update
const editWeightlogs = (req,res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    const {weight,date,notes} = req.body
    const weightlogid = parseInt(req.params.weightlogid);
    const weightlogEdit = user.weightlogs.find(data => data.id === weightlogid);
    if(weightlogEdit){
            weightlogEdit.weight = weight ?? weightlogEdit.weight;
            weightlogEdit.date = date ?? weightlogEdit.date;
            weightlogEdit.notes = notes ?? weightlogEdit.notes;
            return res.status(200).json({
                message:"Updated Weight Logs",
                updateLogs:weightlogEdit
            })
    }
    else{
        return res.status(400).json({
            message:"Not Found"
        })
    }
}
//Delete
const deleteWeightlogs = (req,res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    const weightlogid = parseInt(req.params.weightlogid);
    const index = user.weightlogs.findIndex(data => data.id === weightlogid);
    if(index != -1){
        const deletedWeighlogs = user.weightlogs.splice(index,1)[0];
        return res.status(200).json({
            message:"Deleted Successfully",
            deletedWeight:deletedWeighlogs
        })
    }
}
module.exports = { getWeightlogs, createWeightlogs,editWeightlogs,deleteWeightlogs }