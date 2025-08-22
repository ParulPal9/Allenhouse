const UserModel = require('../models/adminModel')
const path = require('path')
const fs = require('fs')
const adminDefault = function(req,res){


   // res.send("<h1 align='center'>Admin Default Page</h1>")
   res.render('adminViews/admindefault')
}

const adminHome = function(req,res){
    // res.send("<h1 align='center'>Admin Home Page</h1>")


    let userData = [
        {uid:1001,unm:'Sachin',email:'sachin@gmail.com'},
        {uid:1001,unm:'Sachin',email:'sachin@gmail.com'},
        {uid:1001,unm:'Sachin',email:'sachin@gmail.com'},
        {uid:1001,unm:'Sachin',email:'sachin@gmail.com'},
        {uid:1001,unm:'Sachin',email:'sachin@gmail.com'},
    ]
    res.render('adminViews/home.ejs',{userData})
}

const getAdminData = function (req,res){
    let nm = req.params.adminNm
    res.send(`<h1 align='center'>Admin ${nm} Data Page</h1>`)
}


    // localhost:8000/admin/addUser, method=get
    const addUser = async function(req,res){
        if(req.method == 'POST')
        {
            const file = req.files.profilePic; // profilepic is a name of upload control req.fields.unm
            let filePath = "";
             if(file){
               
                const uploadPath = path.join(__dirname, "../public", "uploads");

               //  console.log("__dirname :", __dirname  )
               //  console.log("UPATH", __uploadPath  )

              if (!fs.existsSync(uploadPath)) {          // if filepath is not exist then write this for add file
                fs.mkdirSync(uploadPath);
              }

             const newFileName = Date.now() + "_" + file.name ;


             const fullFilePath = path.join(uploadPath, newFileName);
             console.log("FullPath", fullFilePath);

             fs.renameSync(file.path, fullFilePath);
             filePath = "/uploads/" + newFileName;
             

             }
            

         const newUser = new UserModel({

            userName : req.fields.unm,
            password : req.fields.pwd,
            emailId :req.fields.mailId,
            profilePic:filePath
         })

         let user = await newUser.save()
           if(user){
            res.json({msg: "Record Added Successfully...", user})
           }    


         //console.log(u);
         // console.log(req.fields);
           
           
            
        }
        else
            res.render('adminViews/addUser',{msg:null})
            // res.render('adminViews/addUser')

 }
  const showUser = async function(req, res){

    const userData = await UserModel.find();
    // console.log(userData);
    res.json({userData})
}

const editUser = async function(req, res){

    if(req.method === 'PATCH'){
        const updUser = await UserModel.findByIdAndUpdate(req.params.id, { password: req.fields.pwd, emailId: req.fields.mailId }, {new: true})

        if(updUser)
            res.json({ userData: updUser, msg: "User Updated Successfully.."})
        else 
            res.json({msg:"User Updation Failed..."})

    } else{
    const userData = await UserModel.findOne({_id: req.params.id});
    //console.log(userData);
    if (userData)
    res.status(200).json({ userData, msg: null})
    else 
        res.status(500).json({msg: "User Not Found..."})
    }
}



const deleteUser = async function(req, res){
   const user = await UserModel.findByIdAndDelete(req.params.id);
   if(user)
    res.json({user,msg:'User Data Deleted...'})
}

module.exports = {adminDefault,adminHome,getAdminData,addUser,showUser,editUser,deleteUser }