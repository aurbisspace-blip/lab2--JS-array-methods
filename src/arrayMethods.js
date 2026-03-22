/**
 * @fileoverview Реализация базовых методов для работы с массивами.
 * Все функции реализованы без использования встроенных методов массивов
 * (forEach, map, filter, find, some, every, reduce).
 * @version 1.0.0
 * @author Student
 */

/**
 * Выполняет предоставленную функцию один раз для каждого элемента массива.
 * 
 * @function forEach
 * @param {Array} array - Массив, который нужно перебрать.
 * @param {Function} callback - Функция, которая будет вызвана для каждого элемента.
 * @param {*} callback.element - Текущий обрабатываемый элемент массива.
 * @param {number} callback.index - Индекс текущего элемента.
 * @param {Array} callback.array - Исходный массив, по которому осуществляется обход.
 * @returns {undefined} Функция ничего не возвращает.
 * @throws {TypeError} Если первый аргумент не является массивом.
 * @throws {TypeError} Если второй аргумент не является функцией.
 * 
 * @example
 * const fruits = ['apple', 'banana', 'orange'];
 * forEach(fruits, (element, index) => {
 *   console.log(`Element ${index}: ${element}`);
 * });
 * // Output:
 * // Element 0: apple
 * // Element 1: banana
 * // Element 2: orange
 * 
 * @example
 * // Пример с использованием всех трех аргументов
 * const numbers = [1, 2, 3];
 * forEach(numbers, (element, index, array) => {
 *   console.log(`${element} is at index ${index} in [${array}]`);
 * });
 */
function forEach(array, callback) {
    // Проверка корректности входных данных
    if (!Array.isArray(array)) {
        throw new TypeError(`Первый аргумент должен быть массивом, получено: ${typeof array}`);
    }
    if (typeof callback !== 'function') {
        throw new TypeError(`Второй аргумент должен быть функцией, получено: ${typeof callback}`);
    }

    // Обход массива слева направо
    for (let i = 0; i < array.length; i++) {
        // Вызов колбэка для каждого элемента с передачей element, index, array
        callback(array[i], i, array);
    }
}

/**
 * Создаёт новый массив с результатами вызова указанной функции для каждого элемента.
 * 
 * @function map
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция преобразования элементов.
 * @param {*} callback.element - Текущий обрабатываемый элемент массива.
 * @param {number} [callback.index] - Индекс текущего элемента (необязательный).
 * @param {Array} [callback.array] - Исходный массив (необязательный).
 * @returns {Array} Новый массив с преобразованными элементами.
 * @throws {TypeError} Если первый аргумент не является массивом.
 * @throws {TypeError} Если второй аргумент не является функцией.
 * 
 * @example
 * const numbers = [1, 2, 3, 4, 5];
 * const doubled = map(numbers, (element) => element * 2);
 * console.log(doubled); // [2, 4, 6, 8, 10]
 * 
 * @example
 * // Преобразование строк в их длины
 * const words = ['hello', 'world', 'javascript'];
 * const lengths = map(words, (word) => word.length);
 * console.log(lengths); // [5, 5, 10]
 * 
 * @example
 * // Использование индекса в преобразовании
 * const indexed = map(['a', 'b', 'c'], (element, index) => `${index}: ${element}`);
 * console.log(indexed); // ['0: a', '1: b', '2: c']
 */
function map(array, callback) {
    if (!Array.isArray(array)) {
        throw new TypeError(`Первый аргумент должен быть массивом, получено: ${typeof array}`);
    }
    if (typeof callback !== 'function') {
        throw new TypeError(`Второй аргумент должен быть функцией, получено: ${typeof callback}`);
    }

    const newArray = [];
    for (let i = 0; i < array.length; i++) {
        // Вызов колбэка и добавление результата в новый массив
        newArray.push(callback(array[i], i, array));
    }
    return newArray;
}

/**
 * Создаёт новый массив со всеми элементами, прошедшими проверку, задаваемую в функции.
 * 
 * @function filter
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки элементов.
 * @param {*} callback.element - Текущий обрабатываемый элемент массива.
 * @param {number} [callback.index] - Индекс текущего элемента (необязательный).
 * @param {Array} [callback.array] - Исходный массив (необязательный).
 * @returns {boolean} callback должен возвращать true, если элемент удовлетворяет условию.
 * @returns {Array} Новый массив с элементами, прошедшими проверку.
 * @throws {TypeError} Если первый аргумент не является массивом.
 * @throws {TypeError} Если второй аргумент не является функцией.
 * 
 * @example
 * const numbers = [1, 2, 3, 4, 5, 6];
 * const evenNumbers = filter(numbers, (element) => element % 2 === 0);
 * console.log(evenNumbers); // [2, 4, 6]
 * 
 * @example
 * // Фильтрация строк по длине
 * const words = ['cat', 'elephant', 'dog', 'butterfly'];
 * const longWords = filter(words, (word) => word.length > 3);
 * console.log(longWords); // ['elephant', 'butterfly']
 * 
 * @example
 * // Фильтрация с использованием индекса (только четные индексы)
 * const fruits = ['apple', 'banana', 'orange', 'grape', 'kiwi'];
 * const evenIndexFruits = filter(fruits, (element, index) => index % 2 === 0);
 * console.log(evenIndexFruits); // ['apple', 'orange', 'kiwi']
 */
function filter(array, callback) {
    if (!Array.isArray(array)) {
        throw new TypeError(`Первый аргумент должен быть массивом, получено: ${typeof array}`);
    }
    if (typeof callback !== 'function') {
        throw new TypeError(`Второй аргумент должен быть функцией, получено: ${typeof callback}`);
    }

    const newArray = [];
    for (let i = 0; i < array.length; i++) {
        // Если колбэк вернул true, добавляем элемент в новый массив
        if (callback(array[i], i, array)) {
            newArray.push(array[i]);
        }
    }
    return newArray;
}

/**
 * Возвращает значение первого найденного в массиве элемента,
 * которое удовлетворяет условию проверки.
 * 
 * @function find
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки элементов.
 * @param {*} callback.element - Текущий обрабатываемый элемент массива.
 * @param {number} [callback.index] - Индекс текущего элемента (необязательный).
 * @param {Array} [callback.array] - Исходный массив (необязательный).
 * @returns {boolean} callback должен возвращать true, если элемент удовлетворяет условию.
 * @returns {*} Первый подходящий элемент или undefined, если ничего не найдено.
 * @throws {TypeError} Если первый аргумент не является массивом.
 * @throws {TypeError} Если второй аргумент не является функцией.
 * 
 * @example
 * const numbers = [1, 3, 5, 7, 8, 9];
 * const firstEven = find(numbers, (element) => element % 2 === 0);
 * console.log(firstEven); // 8
 * 
 * @example
 * const users = [
 *   { id: 1, name: 'Alice' },
 *   { id: 2, name: 'Bob' },
 *   { id: 3, name: 'Charlie' }
 * ];
 * const user = find(users, (user) => user.name === 'Bob');
 * console.log(user); // { id: 2, name: 'Bob' }
 * 
 * @example
 * // Элемент не найден
 * const notFound = find([1, 2, 3], (x) => x > 10);
 * console.log(notFound); // undefined
 */
function find(array, callback) {
    if (!Array.isArray(array)) {
        throw new TypeError(`Первый аргумент должен быть массивом, получено: ${typeof array}`);
    }
    if (typeof callback !== 'function') {
        throw new TypeError(`Второй аргумент должен быть функцией, получено: ${typeof callback}`);
    }

    for (let i = 0; i < array.length; i++) {
        // При первом совпадении возвращаем элемент
        if (callback(array[i], i, array)) {
            return array[i];
        }
    }
    // Если ничего не найдено, возвращаем undefined
    return undefined;
}

/**
 * Проверяет, удовлетворяет ли хотя бы один элемент массива условию,
 * заданному в функции.
 * 
 * @function some
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки элементов.
 * @param {*} callback.element - Текущий обрабатываемый элемент массива.
 * @param {number} [callback.index] - Индекс текущего элемента (необязательный).
 * @param {Array} [callback.array] - Исходный массив (необязательный).
 * @returns {boolean} callback должен возвращать true, если элемент удовлетворяет условию.
 * @returns {boolean} true, если хотя бы один элемент прошёл проверку, иначе false.
 * @throws {TypeError} Если первый аргумент не является массивом.
 * @throws {TypeError} Если второй аргумент не является функцией.
 * 
 * @example
 * const numbers = [1, 3, 5, 7, 9];
 * const hasEven = some(numbers, (element) => element % 2 === 0);
 * console.log(hasEven); // false
 * 
 * @example
 * const numbers2 = [1, 2, 3, 4, 5];
 * const hasEven2 = some(numbers2, (element) => element % 2 === 0);
 * console.log(hasEven2); // true
 * 
 * @example
 * // Проверка наличия отрицательных чисел
 * const temperatures = [10, 5, -2, 8];
 * const hasNegative = some(temperatures, (temp) => temp < 0);
 * console.log(hasNegative); // true
 */
function some(array, callback) {
    if (!Array.isArray(array)) {
        throw new TypeError(`Первый аргумент должен быть массивом, получено: ${typeof array}`);
    }
    if (typeof callback !== 'function') {
        throw new TypeError(`Второй аргумент должен быть функцией, получено: ${typeof callback}`);
    }

    for (let i = 0; i < array.length; i++) {
        // При первом совпадении возвращаем true
        if (callback(array[i], i, array)) {
            return true;
        }
    }
    // Если совпадений не найдено, возвращаем false
    return false;
}

/**
 * Проверяет, удовлетворяют ли все элементы массива условию,
 * заданному в функции.
 * 
 * @function every
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция проверки элементов.
 * @param {*} callback.element - Текущий обрабатываемый элемент массива.
 * @param {number} [callback.index] - Индекс текущего элемента (необязательный).
 * @param {Array} [callback.array] - Исходный массив (необязательный).
 * @returns {boolean} callback должен возвращать true, если элемент удовлетворяет условию.
 * @returns {boolean} true, если все элементы прошли проверку, иначе false.
 * @throws {TypeError} Если первый аргумент не является массивом.
 * @throws {TypeError} Если второй аргумент не является функцией.
 * 
 * @example
 * const evenNumbers = [2, 4, 6, 8];
 * const allEven = every(evenNumbers, (element) => element % 2 === 0);
 * console.log(allEven); // true
 * 
 * @example
 * const mixedNumbers = [2, 4, 5, 8];
 * const allEven2 = every(mixedNumbers, (element) => element % 2 === 0);
 * console.log(allEven2); // false
 * 
 * @example
 * // Проверка, что все строки не пустые
 * const strings = ['hello', 'world', 'js'];
 * const allNonEmpty = every(strings, (str) => str.length > 0);
 * console.log(allNonEmpty); // true
 * 
 * @example
 * // Проверка для пустого массива
 * const emptyArray = [];
 * const result = every(emptyArray, (x) => x > 0);
 * console.log(result); // true (вакуумная истина)
 */
function every(array, callback) {
    if (!Array.isArray(array)) {
        throw new TypeError(`Первый аргумент должен быть массивом, получено: ${typeof array}`);
    }
    if (typeof callback !== 'function') {
        throw new TypeError(`Второй аргумент должен быть функцией, получено: ${typeof callback}`);
    }

    for (let i = 0; i < array.length; i++) {
        // Если хотя бы один элемент не прошёл проверку, возвращаем false
        if (!callback(array[i], i, array)) {
            return false;
        }
    }
    // Если все элементы прошли проверку или массив пуст, возвращаем true
    return true;
}

/**
 * Применяет функцию к аккумулятору и каждому элементу массива (слева направо),
 * сводя его к одному значению.
 * 
 * @function reduce
 * @param {Array} array - Исходный массив.
 * @param {Function} callback - Функция-редьюсер.
 * @param {*} callback.accumulator - Накопленное значение, возвращаемое на предыдущем шаге.
 * @param {*} callback.element - Текущий обрабатываемый элемент массива.
 * @param {number} [callback.index] - Индекс текущего элемента (необязательный).
 * @param {Array} [callback.array] - Исходный массив (необязательный).
 * @param {*} [initialValue] - Начальное значение аккумулятора.
 * @returns {*} Накопленное значение аккумулятора после обработки всех элементов.
 * @throws {TypeError} Если первый аргумент не является массивом.
 * @throws {TypeError} Если второй аргумент не является функцией.
 * 
 * @example
 * const numbers = [1, 2, 3, 4, 5];
 * 
 * // Сумма чисел с начальным значением 0
 * const sum = reduce(numbers, (acc, element) => acc + element, 0);
 * console.log(sum); // 15
 * 
 * @example
 * // Произведение чисел (без начального значения)
 * const product = reduce(numbers, (acc, element) => acc * element);
 * console.log(product); // 120
 * 
 * @example
 * // Создание объекта из массива пар [ключ, значение]
 * const pairs = [['a', 1], ['b', 2], ['c', 3]];
 * const obj = reduce(pairs, (acc, [key, value]) => {
 *   acc[key] = value;
 *   return acc;
 * }, {});
 * console.log(obj); // { a: 1, b: 2, c: 3 }
 * 
 * @example
 * // Подсчёт частоты элементов в массиве
 * const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
 * const frequency = reduce(fruits, (acc, fruit) => {
 *   acc[fruit] = (acc[fruit] || 0) + 1;
 *   return acc;
 * }, {});
 * console.log(frequency); // { apple: 3, banana: 2, orange: 1 }
 * 
 * @example
 * // Работа с пустым массивом без начального значения
 * const empty = [];
 * const result = reduce(empty, (acc, x) => acc + x);
 * console.log(result); // undefined
 */
function reduce(array, callback, initialValue) {
    if (!Array.isArray(array)) {
        throw new TypeError(`Первый аргумент должен быть массивом, получено: ${typeof array}`);
    }
    if (typeof callback !== 'function') {
        throw new TypeError(`Второй аргумент должен быть функцией, получено: ${typeof callback}`);
    }

    let accumulator;
    let startIndex;

    // Определение начального значения и индекса старта
    if (initialValue === undefined) {
        // Если initialValue не передан
        if (array.length === 0) {
            // Для пустого массива возвращаем undefined
            return undefined;
        }
        // Начинаем со второго элемента, используя первый как начальное значение
        accumulator = array[0];
        startIndex = 1;
    } else {
        // Если initialValue передан, начинаем с первого элемента
        accumulator = initialValue;
        startIndex = 0;
    }

    // Обход массива и накопление результата
    for (let i = startIndex; i < array.length; i++) {
        accumulator = callback(accumulator, array[i], i, array);
    }

    return accumulator;
}

// Экспорт функций для использования в других модулях
module.exports = {
    forEach,
    map,
    filter,
    find,
    some,
    every,
    reduce
};