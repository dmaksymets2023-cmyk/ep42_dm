console.log("Програма запущена!");
const out = document.getElementById("output");
let logText = "";

function printLine(text = "") {
    console.log(text);
    logText += text + "\n";
    if (out) out.textContent = logText;
}

function readPositiveInt(message) {
    while (true) {
        const raw = prompt(message);
        if (raw === null) return null;
        const num = Number(raw.trim());
        if (Number.isInteger(num) && num >= 1) return num;
        alert("Введіть коректне ціле число >= 1.");
    }
}


const nDiamond = readPositiveInt("Завдання 1. Введіть розмір ромба n (наприклад, 3):");
if (nDiamond !== null) {
    printLine("\n--- Завдання 1: Ромб(n = ${ nDiamond })-- -");
    for (let row = 1; row <= 2 * nDiamond - 1; row++) {
        const k = row <= nDiamond ? row : 2 * nDiamond - row;
        const spaces = " ".repeat(nDiamond - k);

        let asc = "";
        for (let i = 1; i <= k; i++) asc += i;

        let desc = "";
        for (let i = k - 1; i >= 1; i--) desc += i;

        printLine(spaces + asc + desc);
    }
}


const nSeries = readPositiveInt("Завдання 2. Введіть кількість членів ряду n:");
if (nSeries !== null) {
    printLine("\n-- - Завдання 2: Ряд(n = ${ nSeries })-- -");
    const terms = [];
    let sum = 0;

    for (let i = 1; i <= nSeries; i++) {
        terms.push(i === 1 ? "1" : 1 / "${ i }");
        sum += 1 / i;
    }

    printLine("Ряд: " + terms.join(" + "));
    printLine("Сума S = " + sum.toFixed(6));
}


printLine("\n--- Завдання 3: Вгадай число (1..20) ---");
const secret = Math.floor(Math.random() * 20) + 1;
let attempts = 0;

while (true) {
    const input = prompt("Вгадайте число від 1 до 20 (або натисніть Скасувати для виходу):");
    if (input === null) {
        printLine("Гру завершено достроково.");
        break;
    }

    const guess = Number(input.trim());
    if (!Number.isInteger(guess) || guess < 1 || guess > 20) {
        alert("Введіть ціле число в межах від 1 до 20.");
        continue;
    }

    attempts++;
    if (guess < secret) {
        alert("Більше!");
    } else if (guess > secret) {
        alert("Менше!");
    } else {
        alert("Вітаю! Ви вгадали число ${ secret } за ${ attempts } спроб(и).");
        printLine("Вгадано число ${ secret } за ${ attempts } спроб(и).");
        break;
    }
}