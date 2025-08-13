const merge1 = <T>(obj1: T[][]): T[] => {
    const newArray = obj1.reduce((acc, cur) => {
        return [...acc, ...cur];
    }, []);
    console.log(newArray);
    return newArray;
};

const listNumber = [[1, 2], [3, 4], [5, 6]];
merge1(listNumber);