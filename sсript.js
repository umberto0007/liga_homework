// Задача 1.
// Сделать функцию, которая будет позволять вызывать себя последовательно для суммирования
// или при выводе и/или математической операции вернет конечный результат func(2)(3)(5) = 10

function func(sum) {

    const innerFunc = (num) => {
        sum += num;
        return innerFunc;
    }

    innerFunc.valueOf = () => sum;

    innerFunc.toString = () => String(sum);

    return innerFunc;
}

console.log(+func(2)(3)(5));
console.log(String(func(2)(3)(5)));


//-----------------------------------------------------------------------------------------------------------------------


//Задача 2.
// Преобразовать строку в объект, разделяя свойства по точке.
const str = 'one.two.three.four.five';

function stringToObject(value) {
    const arr = value.split('.');
    const obj = {};
    let link = obj;
    for (let key of arr) {
        link[key] = {};
        link = link[key];
    }
    return obj;
}

console.dir(stringToObject(str), { depth: null });



