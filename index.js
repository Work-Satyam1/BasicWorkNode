const express=require('express')

const app=express()
app.use(express.json())

app.get("/",(req,res)=>{
    res.status(201).json(
        {
            "Project":"Keep Gooing"
        }
    )

   // res.send("Hello jiii")
})

app.post("/login",(req,res)=>{
    const {name,email}=req.query;
console.log(name,email)
    res.status(201).json(
        {
            "Name":name,
            "Email":email
        }
    )
})

app.post("/loginBody",(req,res)=>{
    const {name,email,password}=req.body;
    console.log(req.body)
    res.status(201).json({
        message:"this link is also working",
        Name:name,
        Email:email,
        Password:password
    })
})

app.post("/loginParams/:id/:name/:post",(req,res)=>{
    const {id, name,post}=req.params
    console.log(req.params)
    console.log("Params is working")

    res.status(201).json({
        message:"This link is about params",
        id:id,
        name:name,
        post:post
    })
})




app.listen(9000,()=>{
    console.log("Server is working on the port 9000")
})