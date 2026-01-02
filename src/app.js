
//^5.2.1 - 5-major , 2-minor , 1-patch
//^ its means automaticly update


const express = require("express")

const app =express()


app.use("/",(req,res)=>{
    res.send("intial / page")
});

app.use("/hello",(req,res)=>{
    res.send("hello/ page")
});



app.listen(3000,()=>{
    console.log('server lisitening on this port 3000')
})