function calculateSum(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++){
        sum += i;
    }
    return sum;
}

const multiply = function (a, b) {
    return a * b;
};

const power = (a, b ) => a ** b;

function harmonicSeries(n) {
    if (n <= 0) return 0;
    if (n === 1) return 1;
    return 1 / n + harmonicSeries(n - 1);
}

function createMultiplier(multiplier) {
    return function(number) {
        return number * multiplier;
    };
} 

function processSet(set, callback)  {
    set.forEach((element) => {
        callback(element);
    });
}

console.log("Завдання 1 (сума до 5):", calculateSum(5));
console.log("Завдання 2 (4 * 3):", multiply(4, 3));
console.log("Завдання 3 (2^4):", power(2, 4));
console.log("Завдання 4 (гармонічний ряд n = 4):", harmonicSeries(4));

const double =  createMultiplier(2);
console.log("Завдання 5 (замикання *2 для 7):", double(7));

const mySet = new Set([10, 20, 30]);
console.log("Завдання 6* (елементи Set):");
processSet(mySet, (item) => {
    console.log("Елемент:", item * 2);
});