"use strict";
function checkProduct(product) {
    if (product.inStock) {
        return `${product.name} is available for $${product.price}`;
    }
    else {
        return `${product.name} is out of stock`;
    }
}
const item = { name: "Shoes", price: 49.99, inStock: true };
console.log(checkProduct(item));
//number two
function processValue(value) {
    if (typeof value === "number") {
        return value * 2;
    }
    else {
        return value.toUpperCase();
    }
}
console.log(processValue(5)); // 10
console.log(processValue("hello")); // HELLO
function getStudentResult(student) {
    return `${student.name} scored ${student.score}`;
}
const stuudent = { name: "Alice", score: 95 };
console.log(getStudentResult(stuudent));
//number four
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
function getAccess(role) {
    if (role === Role.Admin) {
        return "Full Access";
    }
    else if (role === Role.User) {
        return "Limited Access";
    }
    else {
        return "No Access";
    }
}
console.log(getAccess(Role.Admin)); // Full Access
console.log(getAccess(Role.User)); // Limited Access
console.log(getAccess(Role.Guest)); // No Access
function getUserInfo(person) {
    return `${person.name} - ${person.email}`;
}
const person = { name: "Bob", email: "bob@email.com" };
console.log(getUserInfo(person));
function getTotalScore(students) {
    let total = 0;
    for (const score of students.scores) {
        total += score;
    }
    return total;
}
const students = { name: "Jane", scores: [80, 90, 75] };
console.log(getTotalScore(students));
//number seven
function checkType(value) {
    if (typeof value === "number") {
        return "Number";
    }
    else if (typeof value === "string") {
        return "String";
    }
    else {
        return "Unknown type";
    }
}
console.log(checkType(42)); // Number
console.log(checkType("hello")); // String
console.log(checkType(true)); // Unknown type
