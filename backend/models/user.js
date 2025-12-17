const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true  
    },
    role: {
      type: String,
      enum: ["employee", "manager", "admin"],
      
    },

    token:{
        type: String,
    },
    task:[{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Task'
    }]
})
module.exports = mongoose.model('User', userSchema);
