 const express = require("express")
 //-----------------------------

 const app = express()
 const PORT = 8000
//-----------------------------------DATABASE ------------
 const userDB = {}
 const EMAILS = new Set() 
   //--------------------------MIDDleware
   app.use(express.json())
   //------------------Routes
//--------login route
  app.post("/login", (req, res) =>{
    const {token} = req.body

    const tokenCheck = userDB[token] //✅ ,❌
    if(!tokenCheck){
        res.status(400).json({status: "you do not have an account,please signup first at 'signup"})
    }

        res.status(200).json({status: "you have login succesfully", data: tokenCheck})
  })




  //-----------------------signup

   app.post("/signup", (req, res) =>{
     const {username, password, email} = req.body

     if(EMAILS.has(email)){
        res.status(400).json({status: "Email already taken"})
     }
    // create a token for user
    // time k hasab sy   bar tokn no chage ho ga
      const token = `${Date.now()}` //1231236987234
    // do a entry in dairy
      userDB[token] = {username, password, email}
      EMAILS.add(email)

       res.status(201).json({status: "you have sucessully signup", token: token})

 } )
//------------------------------------Port
app.listen(PORT,(console.log("server is up and running on port 8000")))
