import{readFile, writeFile} from "node:fs/promises";

type Status ="TODO" | "DONE";
type Priority = "high" | "medium" | "low";
type Dept = "Tech"| "HR" | "Sales";

interface Tasks{
    emp_id : number,
    name : string,
    dept: Dept,
    title : string,
    taskStatus : Status;
    taskPriority : Priority
}

const filePath = './tasks.json';
async function loadTasks(): Promise<Tasks[]>{
    try{
        const data = await readFile(filePath,'utf-8');
        return JSON.parse(data);

    }catch{
        return[]
    }
}

async function saveTasks(task :Tasks[]): Promise<void>{
    await writeFile(filePath, JSON.stringify(task, null, 2), 'utf-8')
}

async function addTasks( title: string,name: string, dept: Dept, taskPriority :Priority = "medium"): Promise<void>{
    const tasks = await loadTasks();
    const newTask : Tasks ={
        emp_id : tasks.length > 0 ? tasks[tasks.length -1].emp_id+1 :1, 
        name,
        title,
        dept, 
        taskPriority,
        taskStatus: "TODO", 
    };

    tasks.push(newTask)
    await saveTasks(tasks);
    console.log(`New Task added : [${newTask.emp_id} - ${newTask.name} with priority ${taskPriority} ]`);


}

async function listTasks(){
    const tasks = await loadTasks();
    if(!tasks){
        console.log("NO Tasks available")
    }else {
        console.log("Tasks List: \n")
        for(const task of tasks){
            const{emp_id, name, dept, taskPriority, taskStatus} = task;
            console.log(`${emp_id}  ${name}  with priority ${taskPriority} and status ${taskStatus} of department ${dept}`)
        }
    }
}

async function completeTasks(emp_id: number){
    const tasks = await loadTasks();
    const completed = tasks.find((t)=> t.emp_id === emp_id);
    if (!completed){
        console.log("Task not found!")
        return ;
    }

    completed.taskStatus= "DONE";
    await saveTasks(tasks)
    console.log(`completed Task of id: ${completed.emp_id} : ${completed.title}`)

}


async function delTasks(emp_id : number){
    const tasks = await loadTasks();
    const del = tasks.filter((t)=> t.emp_id!== emp_id);
    if(del.length == tasks.length){
        console.log("given id is not available")
        return;
    }
    await saveTasks(del)
    console.log("successfully deleted")
}

async function main(){
    const [, ,command,args1, args2, args3, args4,args5] = process.argv;
    switch(command){
        case 'add':
            if(!args1)return console.log("Add valid task");
            const priority= (args4?.tolowerCase() as Priority) || 'medium';
            await addTasks(args1,args2,args3, priority);
            break;

        case 'list':
            await listTasks();
            break;

        case 'del':
            await delTasks(Number(args5))
            break;

        case 'done':
            await completeTasks(Number(args5));
            break;

        default:
      console.log("--------------------finish---------------------")
        }
}
function toUpperCase(): Priority {
    throw new Error("Function not implemented.");
}

function tolowerCase(): Priority {
    throw new Error("Function not implemented.");
}

