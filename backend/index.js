const express = require('express') 
const formidable = require('express-formidable')
const adminModel = require('./models/adminModel')
const db = require('./dbConn')
const app = express()
const cors = require ('cors')
const jwt = require("jsonwebtoken");
//  const session = require('express-session')  
// console.log(app);


const HOST = 'localhost'  // 127.0.0.1 (loopback IP)
const PORT = 8000

app.set('view engine', 'ejs')
app.use(express.static('public'))
app.use(formidable())
app.use(cors())

const SECRET_KEY = "mySecretKey"

//
const adminRoutes = require ('./routes/adminRoutes')
app.use('/admin',adminRoutes)


const userRoutes = require('./routes/userRoutes')
app.use('/user',userRoutes)

//For Login
app.get('/login', (req, res)=>{
    res.render('login', {msg: null})
})

//For Login
app.post('/login', async (req, res)=>{

    const user = await adminModel.findOne({emailId: req.fields.mailId})
    // console.log(user);
    if(user)
    {

        if(user && (user.password === req.fields.pwd))
        {    
            const token = jwt.sign(
                {id: user._id, email:user.emailId},
                SECRET_KEY,
                { expiresIn: "1h"}
            )
            res.json( {success: true, message:"", user,token} )
        }
    }
    else{
        res.json({success: false, msg: 'Invalid User ID'})
    }
    


   // res.render('login', {msg: null})
})



app.get('/',(req,res)=>{

   // res.send("<h1>Application Default Page </h1>")
   let name = 'Sachin'
   let msg ="<font size='4' face='chiller'>Hello</font>"
   let isValid = true
   res.render('default',{name,msg,isValid})
})







// http://localhost:8000/home
app.get('/home',(req,res)=>{
// res.send("<h1 align='center'>Application Home Page</h1>")
let fruitNames = ["Apple","Mango","Banana","Pineapple"]
let userData= {uid:1001, unm:'Virat', gender:'Male'}
res.render('home',{fruitNames,userData})

})





app.get('/about',(req,res)=>{
    res.send("<h1 aign='center'>Application About Page</h1>")
})

app.post('/',(req,res)=>{
    res.send("Post Request Handler...")
})

app.listen(PORT,HOST,(err)=>{
    if(err)
        console.log(err);
    else 
        console.log(`Server running at http://${HOST}:${PORT}`);
        
        
})