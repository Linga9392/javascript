let nested = [1, [2, [3, 4], 4], [5]];
let flat = [];

function simpleFlat(arr) {
    for (let item of arr) {
        if (Array.isArray(item)) {
            simpleFlat(item); 
        } else {
            flat.push(item);
        }
    }
}

simpleFlat(nested);
console.log(flat); 