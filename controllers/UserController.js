const userModel = require("../models/UserModel");

// Temporary in-memory state (NOT for production)
const state = { currentUser: null };

// Register
const registerUser = (req, res) => {
    const { name, email, password, gender, age, targetSteps, targetWeight, currentWeight } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: "Name, email and password are required" });
    }

    const existUser = userModel.find(user => user.email === email);
    if (existUser) {
        return res.status(400).json({ message: "Email id is already registered with us" });
    }

    const newUser = {
        id: userModel.length ? userModel[userModel.length - 1].id + 1 : 1,
        name,
        email,
        password,  // ⚠️ plain text for now (better: bcrypt hash)
        gender,
        age,
        targetSteps,
        targetWeight,
        currentWeight,
        worklogs: [],
        weightlogs: [],
        goals: []
    };

    userModel.push(newUser);

    res.status(201).json({
        message: "User registered successfully",
        user: newUser
    });
};

// Login
const loginUser = (req, res) => {
    const { email, password } = req.body;

    const loggedUser = userModel.find(user => user.email === email && user.password === password);
    if (!loggedUser) {
        return res.status(401).json({ message: "Invalid email or password" });
    }

    state.currentUser = loggedUser;
    res.status(200).json({
        message: "Logged in successfully",
        user: loggedUser
    });
};

// Get all users (protected)
const allUsers = (req, res) => {
    res.status(200).json({
        message: "All users list",
        users: userModel
    });
};

// Get user by ID
const userById = (req, res) => {
    const id = parseInt(req.params.id);
    const user = userModel.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({ message: "No user found under this id" });
    }

    res.status(200).json({ message: "User found", user });
};

module.exports = {
    registerUser,
    loginUser,
    allUsers,
    userById,
    state
};
