"use strict";
const merge = (obj1, obj2) => {
    return Object.assign(Object.assign({}, obj1), obj2);
};
const obj1 = { name: "Việt", age: 19 };
const obj2 = { job: "Lập trình viên", company: "Rikkei" };
console.log(merge(obj1, obj2));
