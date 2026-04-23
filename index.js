// 1) Difference between two numbers
function calculateDifference(a, b) {
    return a - b;
}

console.log(
    "1. Difference:", 
    calculateDifference(10, 4)
);

// 2) Check if number is odd
function isOdd(num) {
    return num % 2 !== 0;
}

console.log(
    "2. Is Odd:", 
    isOdd(7)
);

// 3) Find minimum number in array
function findMin(arr) {
    return Math.min(...arr);
}

console.log(
    "3. Minimum:", 
    findMin([5, 2, 9, 1, 7])
);

// 4) Filter even numbers
function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

console.log(
    "4. Even Numbers:", 
    filterEvenNumbers([1, 2, 3, 4, 5, 6])
);

// 5) Sort array in descending order
function sortArrayDescending(arr) {
    return [...arr].sort((a, b) => b - a);
}

console.log(
    "5. Sorted Desc:", 
    sortArrayDescending([3, 1, 8, 2])
);

// 6) Lowercase first letter
function lowercaseFirstLetter(str) {
    return str.charAt(0).toLowerCase() + str.slice(1);
}

console.log(
    "6. Lowercase First:", 
    lowercaseFirstLetter("Hello")
);

// 7) Find average
function findAverage(arr) {
    let sum = arr.reduce((acc, curr) => acc + curr, 0);
    return sum / arr.length;
}

console.log(
    "7. Average:", 
    findAverage([10, 20, 30, 40, 50])
);

// 8) Check leap year
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

console.log(
    "8. Leap Year:", 
    isLeapYear(2028)
);






