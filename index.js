import dotenv from "dotenv";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { readFileSync, writeFileSync } from "fs";

dotenv.config();


const app = express();
const port = process.env.port || 8080;

app.use(express.json());

dotenv.config();

// Get the current file location
const __filename = fileURLToPath(import.meta.url);

// Get the current folder location
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname,"data","employees.json");
function readTasks(){
    const data = readFileSync(filePath,"utf-8")
    const parsedData = JSON.parse(data);
    return parsedData;
}
const Tasks = readTasks();
for (const task of Tasks){
    //console.log(`${task.id} ${task.name} `)
}
app.get("/",(req, res)=>{
    res.status(201).json({
        message:"Welcome to apis"
    })

});

app.get("/doc", (req, res)=>{
    res.send("Welcom !")
});

app.get("/api/tasks",(req,res)=>{
    res.status(200).json(Tasks)
})

app.get("/api/tasks/:id1/:id2",(req,res)=>{
    const id1 = Number(req.params.id1);
    const id2 = Number(req.params.id2);
    const task = Tasks.filter(
        (t)=>t.id ===id1 || t.id ===id2 )
    if(!task){
        res.send("this id is not available")
    }else{
        res.status(200).json(task)
    }
})
app.listen(port, ()=>{
    console.log(`port is running on ${port}`)
})

