let start = 1;
let end = 50;

for (let i = start; i <= end; i++) {
    let count = 0;

    for (let j = 1; j <= i; j++) {
        if (i % j === 0) {
            count++;
        }
    }

    if (count === 2) {
        console.log(i);
    }
}

let arr = [10, 25, 8, 45, 32];

let largest = -Infinity;
let second = -Infinity;

for (let i = 0; i < arr.length; i++) {

    if (arr[i] > largest) {
        second = largest;
        largest = arr[i];
    }
    else if (arr[i] > second && arr[i] !== largest) {
        second = arr[i];
    }
}

console.log("Second Largest:", second);