"use strict";
function getUserCategory(user) {
    if (user.age < 18) {
        return "Minor";
    }
    else if (user.age >= 18 && user.age <= 60) {
        return "Adult";
    }
    else {
        return "Senior";
    }
}
console.log(getUserCategory({ name: "Alice", age: 15 })); // Minor
console.log(getUserCategory({ name: "Bob", age: 30 })); // Adult
console.log(getUserCategory({ name: "Eve", age: 65 })); // Senior
// =====================
// Q2 - Process Value
// =====================
function processValue(value) {
    if (typeof value === "number") {
        return `Double: ${value * 2}`;
    }
    else {
        return `Length: ${value.length}`;
    }
}
console.log(processValue(5)); // Double: 10
console.log(processValue("hello")); // Length: 5
function findProduct(products, id) {
    const found = products.find((p) => p.id === id);
    if (found) {
        return found.name;
    }
    else {
        return "Not found";
    }
}
const products = [
    { id: 1, name: "Shoes", price: 50 },
    { id: 2, name: "Bag", price: 30 },
];
console.log(findProduct(products, 1)); // Shoes
console.log(findProduct(products, 9)); // Not found
// =====================
// Q4 - Role Permissions
// =====================
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["Editor"] = 1] = "Editor";
    Role[Role["Viewer"] = 2] = "Viewer";
})(Role || (Role = {}));
function getPermissions(role) {
    if (role === Role.Admin) {
        return "Full access";
    }
    else if (role === Role.Editor) {
        return "Edit access";
    }
    else {
        return "Read-only access";
    }
}
console.log(getPermissions(Role.Admin)); // Full access
console.log(getPermissions(Role.Editor)); // Edit access
console.log(getPermissions(Role.Viewer)); // Read-only access
function getTotalExpenses(expenses) {
    let total = 0;
    for (const expense of expenses) {
        total += expense.amount;
    }
    return total;
}
const expenses = [
    { title: "Food", amount: 50 },
    { title: "Transport", amount: 20 },
    { title: "Rent", amount: 300 },
];
console.log(getTotalExpenses(expenses)); // 370
async function fetchUserName() {
    // Mock data for testing without network
    const mockUser = { id: 1, name: "Leanne Graham" };
    return `User: ${mockUser.name}`;
}
fetchUserName().then(console.log); // User: Leanne Graham
async function fetchPostTitles() {
    // Mock data for testing without network
    const mockPosts = [
        { id: 1, title: "sunt aut facere repellat provident occaecati excepturi optio reprehenderit" },
        { id: 2, title: "qui est esse" },
        { id: 3, title: "ea molestias quasi exercitationem repellat qui ipsa sit aut" },
        { id: 4, title: "eum et est occaecati" },
        { id: 5, title: "nesciunt porro quisquam sit" },
    ];
    return mockPosts.map((post) => post.title);
}
fetchPostTitles().then(console.log); // first 5 post titles
async function fetchIncompleteTodos() {
    // Mock data for testing without network
    const mockTodos = [
        { id: 1, title: "delectus aut autem", completed: false },
        { id: 2, title: "quis ut nam facilis et officia qui", completed: false },
        { id: 3, title: "fugiat veniam minus", completed: false },
        { id: 4, title: "et porro tempora", completed: true },
    ];
    return mockTodos
        .filter((todo) => todo.completed === false)
        .map((todo) => todo.title);
}
fetchIncompleteTodos().then((titles) => console.log(titles.slice(0, 3))); // first 3 incomplete todos
// =====================
// Q9 - Fetch Data with Error Handling
// =====================
async function fetchData() {
    try {
        // Mock success response
        return "Success";
    }
    catch (error) {
        return "Error occurred";
    }
}
fetchData().then(console.log); // Success
// =====================
// Q10 - Fetch User And Todo
// =====================
async function fetchUserAndTodo() {
    // Mock data for testing without network
    const mockUser = { id: 1, name: "Leanne Graham" };
    const mockTodo = { id: 1, title: "delectus aut autem", completed: false };
    return `User: ${mockUser.name}, Todo: ${mockTodo.title}`;
}
fetchUserAndTodo().then(console.log); // User: Leanne Graham, Todo: delectus aut autem
