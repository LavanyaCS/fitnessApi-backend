const express = require("express");
const { registerUser, loginUser, allUsers, userById } = require("../controllers/UserController");
const checkUser = require("../middleware/CheckUserLogin");
const { getWeightlogs, createWeightlogs, editWeightlogs, deleteWeightlogs } = require("../controllers/WeightLogsController");
const { getWorklogs, createWorklogs,editWorklogs,deleteWorklogs } = require("../controllers/WorkoutController");
const { getGoals, createGoals, editGoals, deleteGoals } = require("../controllers/GoalController");
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", checkUser, allUsers);  // protected
router.get("/users/:id", checkUser, userById);  // protected
router.get("/users/:id/weightlogs",checkUser,getWeightlogs);
router.post("/users/:id/weightlogs",checkUser,createWeightlogs);
router.put("/users/:id/weightlogs/:weightlogid",checkUser,editWeightlogs);
router.delete("/users/:id/weightlogs/:weightlogid",checkUser,deleteWeightlogs);
//WorkOut
router.get("/users/:id/workouts",checkUser,getWorklogs);
router.post("/users/:id/workouts",checkUser,createWorklogs);
router.put("/users/:id/workouts/:workoutid",checkUser,editWorklogs);
router.delete("/users/:id/workouts/:workoutid",checkUser,deleteWorklogs);
//Goals
router.get("/users/:id/goals",checkUser,getGoals);
router.post("/users/:id/goals",checkUser,createGoals);
router.put("/users/:id/goals/:goalid",checkUser,editGoals);
router.delete("/users/:id/goals/:goalid",checkUser,deleteGoals);

module.exports = router;