const express = require("express");
//DB Config
const dbConnection = require("./config/dbConnection");
//Port
require("dotenv").config();
const port = process.env.PORT || 8081;
const app = express();
//CORS - for connectewith fronend
const cors = require("cors");
app.use(cors());

//MiddleWare - Express is usally not allow json so with help of middleware we declared express to use json
app.use(express.json());
//Router
const userRoutes = require("./routes/UserRoutes");
app.use(userRoutes);
//Db connection
dbConnection();
//APp Listning
app.listen(port,() => {
    console.log(`server is running on port ${port}`);
})