const userModal = require("../models/UserModel");
//Read
const getGoals = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({
        message: "List of Goal for Users",
        goal: user.goals
    })
}

//Create
const createGoals = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    const { type,
        target,
        current,
        status,
        startDate,
        endDate,
        notes
 } = req.body;

    if (!type || !startDate || !endDate || !notes) {
        return res.status(400).json({ message: "All field are required" });
    }

// duplicate check (choose whatever uniqueness makes sense; using type+startDate here)
  const duplicate = user.goals.find(g => g.type === type && g.startDate === startDate);
  if (duplicate) return res.status(400).json({ message: "Goal already exists for this type and start date" });

    const newGoals = {
        id: user.goals.length ? user.goals[user.goals.length - 1].id + 1 : 1,
       type,
    target: target ?? null,
    current: current ?? null,
    status: status ?? "Not started",
    startDate,
    endDate,
    notes,
    createdAt: new Date().toISOString()
};

    user.goals.push(newGoals);

    res.status(201).json({
        message: "Goals registered successfully",
        goals: newGoals
    });
};
//Update
const editGoals = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    const { type,
        target,
        current,
        status,
        startDate,
        endDate,
        notes } = req.body
    const goalid = parseInt(req.params.goalid);
    const goalEdit = user.goals.find(data => data.id === goalid);
    if (goalEdit) {
        goalEdit.type = type ?? goalEdit.type;
        goalEdit.target = target ?? goalEdit.target;
        goalEdit.current = current ?? goalEdit.current;
        goalEdit.status = status ?? goalEdit.status;
        goalEdit.startDate = startDate ?? goalEdit.startDate;
        goalEdit.endDate = endDate ?? goalEdit.endDate;
        goalEdit.notes = notes ?? goalEdit.notes;
        goalEdit.createdAt = new Date().toISOString();
        return res.status(200).json({
            message: "Updated Goals",
            updateLogs: goalEdit
        })
    }
    else {
        return res.status(400).json({
            message: "Not Found"
        })
    }
}
//Delete
const deleteGoals = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModal.find(data => data.id === id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    const goalid = parseInt(req.params.goalid);
    const index = user.goals.findIndex(data => data.id === goalid);
    if (index != -1) {
        const deletedGoals = user.goals.splice(index, 1)[0];
        return res.status(200).json({
            message: "Deleted Successfully",
            deletedGoal: deletedGoals
        })
    }
}
module.exports = { getGoals, createGoals, editGoals, deleteGoals }