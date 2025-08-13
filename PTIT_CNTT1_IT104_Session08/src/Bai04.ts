const merge = <T, U>(obj1: T, obj2: U): T & U => {
    return { ...obj1, ...obj2 };
};

const obj1 = {name: "Việt", age: 19};
const obj2 = {job: "Lập trình viên", company: "Rikkei"};
console.log(merge(obj1, obj2))