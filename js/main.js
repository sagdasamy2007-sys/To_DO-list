const inputBox=document.getElementById("inputbox");
const lista=document.getElementById("list");
const butn=document.getElementById("btnn");
let array=[];
const strongRegex = /[a-zA-Z0-9أ-ي]{3,}/;
function addTask()
{
    if (!strongRegex.test(inputBox.value)) {
        alert("يا ريت تكتبي مهمة واضحة (حروف أو أرقام بس) وبلاش رموز غريبة!");
        inputBox.value = ""; // بنفضي الخانة عشان يبدأ من جديد
        return;
    }
    array.push(inputBox.value);
    displayTasks();
    inputBox.value=" ";
    
}

function  displayTasks(){
    let shanta=" ";
    for(let i=0;i<array.length;i++)
    {
        shanta+= ` 
                <li onclick="ToggleTask(this)" >${array[i]}</li>
        `
    }
        
    lista.innerHTML=shanta;
    if(array.length>0)
    {
        butn.classList.remove("d-none");
    }
    else{
        butn.classList.add("d-none");
    }
};

function ToggleTask(element)
{
    element.classList.toggle("checked");
}
function clearAll(){
    array=[];
    lista.innerHTML=" ";
    displayTasks();
}