const mongoose = require('mongoose')
const UserSchema = new mongoose.Schema({
    userName:{type:String,required:true},
    password:{type:String,required:true},
    emailId:{type:String,required:true},
    isActive:{type:Boolean,required:true,default:false },
    hasRole:{type:String,enum:["admin",'user'],default:'user'},
    createdAt:{type:Date,default:Date.now},
    // regDate:{type:Date,required:true,}
    profilePic: {type:String}
})


const UserModel = new mongoose.model('UserData',UserSchema)

module.exports = UserModel