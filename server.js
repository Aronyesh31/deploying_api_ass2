const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser:true,
  useUnifiedTopology:true,

})
.then(()=> console.log("MongoDB is successfully connected"))
.catch(err => console.log("MongoDB connection error",err));

const taskSchema = new mongoose.Schema({
  title:{
    type:String,
    required:true
  },
  description:{
    type:String,
    required:true 

  },
  priority:{
    type:String,
    required:true,
    enum:[ "low", "medium", "high", "urgent"]
  },
  status:{
    type:String,
    default:"pending"
  },
  createdAt:{
    type:Date,
    default:Date.now

  }
  
})
const Task = mongoose.model("Task",taskSchema);
app.post('/tasks',(req,res)=>{
  const{title,description,priority} = req.body;
  if(!title || !description || !priority){
    return res.status(400).json({message:"title,description and priority are required"});
  }
  const item = new Task({title,description,priority});
  item.save()
  .then(savedItem =>{
    res.status(201).json({message:"task added successfully",item:savedItem});
  })
  .catch(err => {
  res.status(500).json({ message: "Error adding task", error: err.message });
});


})
app.get('/tasks',(req,res) =>{
    Task.find()
    .then(items =>{
      res.json(items);
    })
    .catch(err =>{
      res.status(500).json({message:"Error fetching items",error:err.message})
    });



});
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>{
  console.log(`Server running at http://localhost:${PORT}`);
});

