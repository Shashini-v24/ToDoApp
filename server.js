const express= require("express");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.X_ZOHO_CATALYST_LISTEN_PORT || 8003;

app.use(express.json());
app.use(express.static('public'));

const DB_PATH = path.join(__dirname,"storage.json");


function readFile(){
    const data = fs.readFileSync(DB_PATH);
    return JSON.parse(data);
}

function writeFile(file){
    fs.writeFileSync(DB_PATH,file);
}

app.get('/api/getTask',(req,res)=>{
    const data = readFile();
    res.json(data);
})

app.post('/api/addTask',(req,res) =>{
    const task = req.body.task;
    const file = readFile();
    
    const obj = {"name":task,"status":"active"};
    file.task.push(obj);
    writeFile(JSON.stringify(file));
    res.json({"message": "Added successfully"});
})

app.post('/api/updateTask',(req,res) =>{
    const name = req.body.name;
    const status = req.body.status;
    const file = readFile();

    for (let i=0; i<file.task.length; i++){
        if (file.task[i].name ==name){
            file.task[i].status = status;
            break;
        }
    }
    
    writeFile(JSON.stringify(file));
    res.json({"message": "Updated Successfully"});
})

app.post('/api/clearCompleted',(req,res)=>{
    const file = readFile();
    file.task = file.task.filter(item=>item.status!="completed");
    writeFile(JSON.stringify(file));
    res.json({"message": "Cleared successfully"});

})

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});