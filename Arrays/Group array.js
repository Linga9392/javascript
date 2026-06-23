function groupBy(arr, key) {
    let result = {};

    for (let item of arr) {
        let groupKey = item[key]; 

        if (!result[groupKey]) {
            result[groupKey] = []; 
        }
        result[groupKey].push(item); 
    }

    return result;
}

const people = [
    { name: 'Ali', city: 'HYD' },
    { name: 'Sara', city: 'MUM' },
    { name: 'Raj', city: 'HYD' }
];

console.log(groupBy(people, 'city'));