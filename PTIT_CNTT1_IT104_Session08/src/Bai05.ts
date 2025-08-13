const findFirstEven = <T>(arr: T[]): T | undefined => {
    for (const item of arr) {
        if (typeof item === "number" && item % 2 === 0) {
            return item;
        }
    }
    return undefined;
};

console.log(findFirstEven([1, 3, 5, 8, 10])); 
console.log(findFirstEven([1, 3, 5]));