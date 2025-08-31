let form = document.getElementById("to-do");
form.addEventListener("submit",function (e) {
    e.preventDefault()
    let addTask = document.querySelector(".add");
    let result = document.querySelector(".result");
    if(addTask.value !== ""){
        // Create div contain of data of each task
        let div = document.createElement("div");
        // Create checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = `${addTask.value.toLowerCase()}`;
        // Styling checkbox
        checkbox.style.cssText =  "width:20px; height: 50px; font-size:100px; cursor:pointer";
        // Create para to contatin the task contnet
        let p = document.createElement("p");
        p.innerHTML = `${addTask.value}`;
        //Styling para 
        p.style.cssText = "font-size:17px; letter-spacing: 2px; flex:1 ; margin-left:20px;"
        // create delete button
        let button = document.createElement("button");
        button.className = "delete";
        button.innerHTML = "X";
        // Styling button
        button.style.cssText = "background-color: red; padding: 5px 10px; color:white; border:none; cursor:pointer;font-size:17px;";
        //Add Elements
        div.appendChild(checkbox);
        div.appendChild(p);
        div.appendChild(button);
        div.className = "task";
        // Styling div
        div.style.cssText = "display:flex; justify-content:space-between; align-items: center;margin-bottom:25px"
        result.appendChild(div);
        // Checkbox styling after checked
        checkbox.addEventListener("click",function(){
            //Styling para
            p.style.textDecoration = "line-through";
        })
        // checkbox.addEventListener("",function() {
        //     p.style.textDecoration = "none";
        // })
        // Delete after click
        button.addEventListener("click",function(){
            div.remove();
        })
    }
})