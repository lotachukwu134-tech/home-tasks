"use strict";
// =====================
// Q1 - Generic Identity Function
// =====================
function identity(value) {
    return value;
}
console.log(identity(42)); // 42
console.log(identity("hello")); // hello
console.log(identity(true)); // true
// =====================
// Q2 - Generic Array Wrapper
// =====================
function getFirstElement(arr) {
    if (arr.length === 0) {
        return undefined;
    }
    return arr[0];
}
console.log(getFirstElement([1, 2, 3])); // 1
console.log(getFirstElement(["a", "b", "c"])); // a
console.log(getFirstElement([])); // undefined
const userResponse = {
    data: { name: "Alice" },
    success: true,
};
const numbersResponse = {
    data: [1, 2, 3],
    success: true,
};
console.log(userResponse); // { data: { name: 'Alice' }, success: true }
console.log(numbersResponse); // { data: [1, 2, 3], success: true }
// =====================
// Q4 - Generic Function with Constraints
// =====================
function getLength(item) {
    return item.length;
}
console.log(getLength("hello")); // 5
console.log(getLength([1, 2, 3, 4])); // 4
// =====================
// Q5 - Generic Key Access
// =====================
function getProperty(obj, key) {
    return obj[key];
}
const perrson = { name: "Bob", age: 25 };
console.log(getProperty(person, "name")); // Bob
console.log(getProperty(person, "age")); // 25
// =====================
// Q6 - Generic Map Function
// =====================
function mapArray(arr, callback) {
    return arr.map(callback);
}
console.log(mapArray([1, 2, 3], (n) => n * 2)); // [2, 4, 6]
console.log(mapArray(["a", "b"], (s) => s.toUpperCase())); // ['A', 'B']
// =====================
// Q7 - Generic Class (Storage System)
// =====================
class DataStore {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        this.items = this.items.filter((i) => i !== item);
    }
    getItems() {
        return this.items;
    }
}
const store = new DataStore();
store.addItem("apple");
store.addItem("banana");
store.removeItem("apple");
console.log(store.getItems()); // ['banana']
// =====================
// Q8 - Generic Promise Wrapper
// =====================
async function handlePromise(promise) {
    try {
        const data = await promise;
        return { data, error: null };
    }
    catch (err) {
        return { data: null, error: String(err) };
    }
}
// Test it
handlePromise(Promise.resolve("Success!")).then(console.log); // { data: 'Success!', error: null }
handlePromise(Promise.reject("Something went wrong")).then(console.log); // { data: null, error: '...' }
// =====================
// Q9 - Generic Reduce Function
// =====================
function reduceArray(arr, callback, initialValue) {
    return arr.reduce(callback, initialValue);
}
const sum = reduceArray([1, 2, 3, 4], (acc, curr) => acc + curr, 0);
console.log(sum); // 10
const joined = reduceArray(["a", "b", "c"], (acc, curr) => acc + curr, "");
console.log(joined); // abc
// =====================
// Q10 - Generic Event System
// =====================
class EventEmitter {
    listeners = {};
    on(eventName, callback) {
        if (!this.listeners[eventName]) {
            this.listeners[eventName] = [];
        }
        this.listeners[eventName].push(callback);
    }
    emit(eventName, data) {
        if (this.listeners[eventName]) {
            this.listeners[eventName].forEach((callback) => callback(data));
        }
    }
}
const emitter = new EventEmitter();
emitter.on("greet", (data) => console.log("Event received:", data));
emitter.emit("greet", "Hello World!"); // Event received: Hello World!
const user = { name: "Alice", email: "alice@email.com" };
console.log(user); // { name: 'Alice', email: 'alice@email.com' }
