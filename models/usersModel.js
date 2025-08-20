const mongoose = require("moongoose");

const worklogSchema = new mongoose.Schema({
    date: String,
    exercise: String,
    duration: String,
    notes: String,
    id: Number
});

const weightlogSchema = new mongoose.Schema({
    weight: String,
    date: String,
    notes: String,
    id: Number
});

const goalSchema = new mongoose.Schema({
    id: Number,
    type: String,
    target: String,
    current: String,
    status: String,
    startDate: String,
    endDate: String,
    notes: String,
    createdAt: Date
});
const userSchema = new mongoose.schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type: String,
        required:true,unique: true,
    },
    password:{
        type:String,
        required:true
    },
    gender:String,
    age: Number,
    targetSteps:Number,
    totalWeight:Number,
    targetWeight:Number,
    currentWeight:Number,
    worklogs:[worklogSchema],
    weightlogs:[weightlogSchema],
    goals:[goalSchema]
    
});

const Users = mongoose.modal("Users",userSchema);
module.exports = Users;
