const EventEmitter = require("events");

// 1. Create a custom EventEmitter
const myEmitter = new EventEmitter();

// 2. Register custom events
myEmitter.on("greet", (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js.`);
});

myEmitter.on("exit", (code) => {
    console.log(`Program exited with code: ${code}`);
});

// 3. Simulate DOM-like click events
const button = new EventEmitter();

button.on("click", () => {
    console.log("Button clicked: First listener");
});

button.on("click", () => {
    console.log("Button clicked: Second listener");
});

// 4. Start the program
console.log("Program Started");

// 5. Trigger custom events
myEmitter.emit("greet", "Manish");
myEmitter.emit("exit", 0);

// 6. Trigger click event
button.emit("click");

// 7. Demonstrate Node.js Event Loop
process.nextTick(() => {
    console.log("Next Tick Callback");
});

setTimeout(() => {
    console.log("SetTimeout Callback");
}, 0);

setImmediate(() => {
    console.log("SetImmediate Callback");
});

// 8. Synchronous message
console.log("Program Ended");

