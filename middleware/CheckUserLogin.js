const { state } = require("../controllers/UserController");
// INSTEAD OF IMPORTING CURRENTUSER FROM CONTROLLER, USED THE REFERENCE STATE TO COLLECT THE INFORMATION

const checkUser = (req, res, next) => {
    const currentUser = state.currentUser;
    if (!currentUser) {
        return res.status(401).json({ message: "Please log in first" });
    }
    next();
};


module.exports = checkUser;
