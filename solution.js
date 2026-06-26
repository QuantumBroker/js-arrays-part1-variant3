// Система керування завданнями (Task Tracker)

// Початковий масив рандомних завдань для перевірки логіки
let tasks = [
    { id: 1, title: "Зібрати аналітику", description: "Підготувати звітні графіки за поточний місяць", priority: "high", status: "done", category: "Робота", deadline: "2026-06-20" },
    { id: 2, title: "Оновити компоненти", description: "Перевірити версії пакетів у проекті", priority: "high", status: "in-progress", category: "Розробка", deadline: "2026-06-28" },
    { id: 3, title: "Замовити продукти", description: "Купити овочі та фрукти на тиждень", priority: "low", status: "todo", category: "Побут", deadline: "2026-06-24" }, // Прострочено
    { id: 4, title: "Полагодити техніку", description: "Оглянути систему охолодження", priority: "medium", status: "todo", category: "Побут", deadline: "2026-06-30" }
];

/**
 * Додавання нового завдання до масиву
 */
function createTask(task) {
    if (!task || !task.title || !task.category || !task.deadline) {
        console.log("Помилка: Некоректні дані для створення завдання!");
        return null;
    }
    
    const newTask = {
        id: Date.now() + Math.random(),
        title: task.title,
        description: task.description || "",
        priority: task.priority || "medium",
        status: task.status || "todo",
        category: task.category,
        deadline: task.deadline,
        createdAt: new Date().toISOString().split('T')[0]
    };

    tasks.push(newTask);
    return newTask;
}

/**
 * Фільтрація завдань за критеріями
 */
function filterTasks({ status = null, priority = null, deadline = null } = {}) {
    if (!Array.isArray(tasks) || tasks.length === 0) return [];
    
    return tasks.filter(task => {
        const matchStatus = status ? task.status === status : true;
        const matchPriority = priority ? task.priority === priority : true;
        const matchDeadline = deadline ? task.deadline === deadline : true;
        return matchStatus && matchPriority && matchDeadline;
    });
}

/**
 * Сортування завдань за вказаним параметром
 */
function sortTasks(criterion = "deadline") {
    if (!Array.isArray(tasks) || tasks.length === 0) return [];
    
    const priorityWeight = { high: 3, medium: 2, low: 1 };

    return [...tasks].sort((a, b) => {
        if (criterion === "priority") {
            return (priorityWeight[b.priority] || 0) - (priorityWeight[a.priority] || 0);
        }
        if (criterion === "deadline") {
            return new Date(a.deadline) - new Date(b.deadline);
        }
        if (criterion === "createdAt") {
            return new Date(a.createdAt) - new Date(b.createdAt);
        }
        return 0;
    });
}

/**
 * Збір статистики по масиву завдань
 */
function getTaskStatistics() {
    if (!Array.isArray(tasks) || tasks.length === 0) {
        return { total: 0, done: 0, todo: 0, inProgress: 0, overdue: 0, completionRate: "0%" };
    }

    const today = new Date().toISOString().split('T')[0];

    const stats = tasks.reduce((acc, task) => {
        if (task.status === "done") acc.done++;
        if (task.status === "todo") acc.todo++;
        if (task.status === "in-progress") acc.inProgress++;

        // Автоматична перевірка прострочених (якщо не зроблено і дедлайн минув)
        if (task.status !== "done" && task.deadline < today) {
            acc.overdue++;
        }

        return acc;
    }, { done: 0, todo: 0, inProgress: 0, overdue: 0 });

    const total = tasks.length;
    const completionRate = total > 0 ? `${Math.round((stats.done / total) * 100)}%` : "0%";

    return { total, ...stats, completionRate };
}

/**
 * Пошук за назвою або описом
 */
function searchTasks(query) {
    if (!query || typeof query !== "string") return tasks;
    const lowerQuery = query.toLowerCase();
    
    return tasks.filter(task => 
        task.title.toLowerCase().includes(lowerQuery) || 
        task.description.toLowerCase().includes(lowerQuery)
    );
}

/**
 * Групування завдань за категоріями
 */
function groupTasksByCategory() {
    if (!Array.isArray(tasks) || tasks.length === 0) return {};
    
    return tasks.reduce((groups, task) => {
        if (!groups[task.category]) {
            groups[task.category] = [];
        }
        groups[task.category].push(task);
        return groups;
    }, {});
}


// Автоматична демонстрація роботи алгоритмів
console.log("=== Результати роботи трекера завдань ===");

console.log("\n1. Додавання нового коректного завдання:");
createTask({ title: "Пройти тестування", description: "Перевірити роботу модулів системи", priority: "medium", category: "Тести", deadline: "2026-07-05" });
console.log(`Завдання додано успішно. Кількість об'єктів у базі: ${tasks.length}`);

console.log("\n2. Пошук елементів за ключовим словом 'звіт':");
console.log(searchTasks("звіт").map(t => t.title));

console.log("\n3. Фільтрація списку за статусом 'todo':");
console.log(filterTasks({ status: "todo" }).map(t => `${t.title} (дедлайн: ${t.deadline})`));

console.log("\n4. Сортування списку за дедлайном:");
console.log(sortTasks("deadline").map(t => `${t.title} (дата: ${t.deadline})`));

console.log("\n5. Групування об'єктів за категоріями:");
const grouped = groupTasksByCategory();
Object.keys(grouped).forEach(cat => {
    console.log(`Категорія "${cat}":`, grouped[cat].map(t => t.title));
});

console.log("\n6. Підсумкова статистика системи:");
console.log(getTaskStatistics());