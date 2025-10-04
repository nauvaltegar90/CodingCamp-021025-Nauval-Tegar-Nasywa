const todoInput = document.getElementById("todo-input");
const dateInput = document.getElementById("date-input");
const addBtn = document.getElementById("add-btn");
const filterBtn = document.getElementById("filter-btn");
const deleteAllBtn = document.getElementById("delete-all-btn");
const todoList = document.getElementById("todo-list");

// --- Data Aplikasi ---
let todos = JSON.parse(localStorage.getItem('todos')) || [];
let filterMode = false; // Status untuk melacak apakah mode filter 'Pending' sedang aktif

// --- Fungsi Penyimpanan Data ---
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

// --- Fungsi Render/Tampilan ---
function renderTodos() {
    const arrayToRender = filterMode
        ? todos.filter(todo => !todo.done)
        : todos;
        
    todoList.innerHTML = ""; 

    // 2. Tampilkan pesan jika tidak ada tugas
    if (arrayToRender.length === 0) {
        const message = filterMode ? "No pending tasks found" : "No task found";
        todoList.innerHTML = `<tr><td colspan="4" style="text-align:center; color:gray;">${message}</td></tr>`;
        return;
    }
    
    // 3. Render setiap tugas
    arrayToRender.forEach(todo => {
        let row = document.createElement("tr");
        const isDone = todo.done;
        
        row.innerHTML = `
            <td class="${isDone ? 'status-done' : ''}">${todo.task}</td>
            <td>${todo.date}</td>
            <td>${isDone ? "Done" : "Pending"}</td>
            <td>
                <button class="status-btn-toggle" onclick="toggleStatusByTask('${todo.task.replace(/'/g, "\\'")}', '${todo.date}')">✔</button>
                <button class="delete-btn" onclick="deleteTodoByTask('${todo.task.replace(/'/g, "\\'")}', '${todo.date}')">🗑</button>
            </td>
        `;
        todoList.appendChild(row);
    });
}

// --- Fungsi Logika ---

// 1. Tambah Tugas
function addTodo() {
    const task = todoInput.value.trim();
    const date = dateInput.value;

    if (!task || !date) {
        alert("Please enter both a task and a due date!");
        return;
    }

    todos.push({ task, date, done: false });
    
    // Reset input dan simpan data
    todoInput.value = "";
    dateInput.value = "";
    saveTodos();
    renderTodos();
}

// 2. Toggle Status (Menggunakan Task dan Date untuk menemukan index asli)
function toggleStatusByTask(task, date) {
    const index = todos.findIndex(t => t.task === task && t.date === date);
    
    if (index !== -1) {
        todos[index].done = !todos[index].done;
        saveTodos();
        renderTodos();
    }
}

// 3. Hapus Tugas (Menggunakan Task dan Date untuk menemukan index asli)
function deleteTodoByTask(task, date) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    // Hanya simpan tugas yang TIDAK cocok dengan task dan date yang diberikan
    todos = todos.filter(t => !(t.task === task && t.date === date));
    
    saveTodos();
    renderTodos();
}

// 4. Hapus Semua Tugas
function deleteAll() {
    if (!confirm("Are you sure you want to delete ALL tasks? This cannot be undone.")) {
        return;
    }
    todos = [];
    saveTodos();
    renderTodos();
}

// 5. Filter Tugas (Show Pending)
function filterTodos() {
    filterMode = !filterMode; 
    
    // Ubah teks tombol sesuai mode
    filterBtn.textContent = filterMode ? "Show All" : "Filter Pending";
    
    renderTodos();
}

addBtn.addEventListener("click", addTodo);
deleteAllBtn.addEventListener("click", deleteAll);
filterBtn.addEventListener("click", filterTodos);

renderTodos(); 
