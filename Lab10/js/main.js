console.log("Програма запущена!");

// Завдання 1: Ромб з чисел
let nDiamond = Number(prompt("Завдання 1. Введіть розмір ромба n (наприклад, 3):"));

if (nDiamond >= 1) {
    console.log("--- Завдання 1: Ромб ---");

    // Верхня частина ромба
    for (let row = 1; row <= nDiamond; row++) {
        let line = "";
        for (let s = 1; s <= nDiamond - row; s++) line += " ";
        for (let i = 1; i <= row; i++) line += i;
        for (let i = row - 1; i >= 1; i--) line += i;
        console.log(line);
    }

    // Нижня частина ромба
    for (let row = nDiamond - 1; row >= 1; row--) {
        let line = "";
        for (let s = 1; s <= nDiamond - row; s++) line += " ";
        for (let i = 1; i <= row; i++) line += i;
        for (let i = row - 1; i >= 1; i--) line += i;
        console.log(line);
    }
}

// Завдання 2: Сума ряду
let nSeries = Number(prompt("Завдання 2. Введіть кількість членів ряду n:"));

if (nSeries >= 1) {
    let sum = 0;
    let text = "";

    for (let i = 1; i <= nSeries; i++) {
        sum += 1 / i;
        if (i === 1) {
            text += "1";
        } else {
            text += " + 1/" + i;
        }
    }

    console.log("--- Завдання 2: Ряд ---");
    console.log("Ряд: " + text);
    console.log("Сума S = " + sum.toFixed(6));
}

// Завдання 3: Вгадай число (1..20)
let secret = Math.floor(Math.random() * 20) + 1;
let attempts = 0;

console.log("--- Завдання 3: Вгадай число ---");

while (true) {
    let guess = Number(prompt("Вгадайте число від 1 до 20:"));
    attempts++;

    if (guess < secret) {
        alert("Більше!");
    } else if (guess > secret) {
        alert("Менше!");
    } else {
        alert(`Вітаю! Ви вгадали число ${secret} за ${attempts} спроб(и).`);
        console.log(`Вгадано число ${secret} за ${attempts} спроб(и).`);
        break;
    }
}