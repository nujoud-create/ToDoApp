function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (!taskText) {
        alert("اكتب مهمة أولاً!");
        return;
    }

    const taskList = document.getElementById('taskList');

    const li = document.createElement('li');
    li.innerHTML = `${taskText} <button onclick="this.parentElement.remove()">حذف</button>`;

    taskList.appendChild(li);

    taskInput.value = ""; // تفريغ خانة الإدخال بعد الإضافة
}