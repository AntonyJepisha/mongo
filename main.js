import express from "express"
const app= express()
const PORT=1234;

app.get("/",(req,res)=>{
    res.json({msg:"hello  student"})
})
  
app.get('/movies',()=>{

})

app.post('/movies',()=>{
    
})

app.put('/movies/:id',()=>{
    
})

app.get('/movies/:id',()=>{
    
})


app.listen(PORT,()=>{
   console.log(`this server is running at http://localhost:${PORT}`);
})