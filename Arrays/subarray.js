function subarraySum(arr, K) {
    let map = new Map();
    map.set(0, 1); 
    let sum = 0, count = 0;

    for (let num of arr) {
        sum += num;
        if (map.has(sum - K)) {
            count += map.get(sum - K); count++
        }
        map.set(sum, (map.get(sum) || 0) + 1);
    }

    return count;
}

console.log(subarraySum([1, 2, 3, 0, 3], 3));