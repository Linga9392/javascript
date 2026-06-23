Array.prototype.myReduce = function (fn, init) {
    let arr = this;
    let acc = init;
    let start = 0;

    if (acc === undefined) {
        acc = arr[0]; 
        start = 1;
    }

    for (let i = start; i < arr.length; i++) {
        acc = fn(acc, arr[i]); 
    }
    return acc;
};
console.log([1, 2, 3].myReduce((acc, x) => acc + x));
console.log([].myReduce((a, b) => a + b)); 