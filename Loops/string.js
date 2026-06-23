let n = 3;
let matrix = [];
let num = 1;

for (let i = 0; i < n; i++) {
    matrix[i] = [];
}

let top = 0, bottom = n - 1, left = 0, right = n - 1;

while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i++) matrix[top][i] = num++;
    top++;

    for (let i = top; i <= bottom; i++) matrix[i][right] = num++;
    right--;

    for (let i = right; i >= left; i--) matrix[bottom][i] = num++;
    bottom--;

    for (let i = bottom; i >= top; i--) matrix[i][left] = num++;
    left++;
}

for (let row of matrix) {
    console.log(row.join(" "));
}
