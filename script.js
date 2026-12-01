
function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter your homework!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = task + " ";

    const button = document.createElement("button");
    button.textContent = "Complete";

    button.onclick = function () {
        li.style.textDecoration = "line-through";
        button.remove();
    };

    li.appendChild(button);
    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
