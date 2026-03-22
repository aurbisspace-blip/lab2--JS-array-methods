/**
 * @fileoverview Демонстрация работы реализованных методов работы с массивами.
 * Запуск: node index.js
 */

const {
    forEach,
    map,
    filter,
    find,
    some,
    every,
    reduce
} = require('./src/arrayMethods');

// ==================== Демонстрация forEach ====================
console.log('=' .repeat(50));
console.log('1. Демонстрация forEach');
console.log('=' .repeat(50));

const fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi'];
console.log('Исходный массив:', fruits);
console.log('Вывод элементов с индексами:');
forEach(fruits, (element, index) => {
    console.log(`  Элемент ${index}: ${element}`);
});

// ==================== Демонстрация map ====================
console.log('\n' + '=' .repeat(50));
console.log('2. Демонстрация map');
console.log('=' .repeat(50));

const numbers = [1, 2, 3, 4, 5];
console.log('Исходный массив чисел:', numbers);

const doubled = map(numbers, (element) => element * 2);
console.log('Удвоенные значения:', doubled);

const squared = map(numbers, (element) => element ** 2);
console.log('Квадраты чисел:', squared);

// ==================== Демонстрация filter ====================
console.log('\n' + '=' .repeat(50));
console.log('3. Демонстрация filter');
console.log('=' .repeat(50));

const mixedNumbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log('Исходный массив:', mixedNumbers);

const evenNumbers = filter(mixedNumbers, (element) => element % 2 === 0);
console.log('Чётные числа:', evenNumbers);

const greaterThanFive = filter(mixedNumbers, (element) => element > 5);
console.log('Числа больше 5:', greaterThanFive);

// ==================== Демонстрация find ====================
console.log('\n' + '=' .repeat(50));
console.log('4. Демонстрация find');
console.log('=' .repeat(50));

const users = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 35 },
    { id: 4, name: 'Diana', age: 28 }
];

console.log('Пользователи:', users);

const foundUser = find(users, (user) => user.name === 'Bob');
console.log('Найденный пользователь (Bob):', foundUser);

const firstOver30 = find(users, (user) => user.age > 30);
console.log('Первый пользователь старше 30:', firstOver30);

const notFound = find(numbers, (element) => element > 10);
console.log('Поиск числа > 10 в [1,2,3,4,5]:', notFound);

// ==================== Демонстрация some ====================
console.log('\n' + '=' .repeat(50));
console.log('5. Демонстрация some');
console.log('=' .repeat(50));

console.log('Массив чисел:', numbers);
const hasEven = some(numbers, (element) => element % 2 === 0);
console.log('Есть ли чётные числа?', hasEven);

const hasNegative = some(numbers, (element) => element < 0);
console.log('Есть ли отрицательные числа?', hasNegative);

const hasLongName = some(users, (user) => user.name.length > 6);
console.log('Есть ли пользователь с именем длиннее 6 символов?', hasLongName);

// ==================== Демонстрация every ====================
console.log('\n' + '=' .repeat(50));
console.log('6. Демонстрация every');
console.log('=' .repeat(50));

const allPositive = every(numbers, (element) => element > 0);
console.log('Все числа положительные?', allPositive);

const allEven = every([2, 4, 6, 8], (element) => element % 2 === 0);
console.log('Все числа чётные?', allEven);

const allAdults = every(users, (user) => user.age >= 18);
console.log('Все пользователи совершеннолетние?', allAdults);

// ==================== Демонстрация reduce ====================
console.log('\n' + '=' .repeat(50));
console.log('7. Демонстрация reduce');
console.log('=' .repeat(50));

console.log('Массив чисел:', numbers);
const sum = reduce(numbers, (acc, element) => acc + element, 0);
console.log('Сумма чисел:', sum);

const product = reduce(numbers, (acc, element) => acc * element);
console.log('Произведение чисел:', product);

// Сложный пример: группировка по возрасту
const ageGroups = reduce(users, (acc, user) => {
    const ageGroup = Math.floor(user.age / 10) * 10;
    const groupKey = `${ageGroup}-${ageGroup + 9}`;
    if (!acc[groupKey]) {
        acc[groupKey] = [];
    }
    acc[groupKey].push(user.name);
    return acc;
}, {});
console.log('Пользователи по возрастным группам:', ageGroups);

// ==================== Обработка ошибок ====================
console.log('\n' + '=' .repeat(50));
console.log('8. Проверка обработки ошибок');
console.log('=' .repeat(50));

try {
    // Попытка передать не массив
    forEach('not an array', (x) => console.log(x));
} catch (error) {
    console.log('Ошибка (ожидаемо):', error.message);
}

try {
    // Попытка передать не функцию
    map([1, 2, 3], 'not a function');
} catch (error) {
    console.log('Ошибка (ожидаемо):', error.message);
}

console.log('\n' + '=' .repeat(50));
console.log('Все демонстрации завершены успешно!');
console.log('=' .repeat(50));