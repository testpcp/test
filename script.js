// Simple test JavaScript file

function greet(name) {
    return `Hello, ${name}!`;
}

function add(a, b) {
    return a + b;
}

console.log(greet('World'));
console.log('2 + 3 =', add(2, 3));

// Test DOM manipulation
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
});
