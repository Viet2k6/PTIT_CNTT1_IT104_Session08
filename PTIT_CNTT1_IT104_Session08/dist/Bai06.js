"use strict";
const findElement = (arr, value) => {
    for (const item of arr) {
        if (item === value) {
            return item;
        }
    }
    return undefined;
};
console.log(findElement([1, 2, 3, 4], 2));
console.log(findElement([1, 2, 3], 4));
