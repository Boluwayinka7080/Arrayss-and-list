let integers = [2, 3, 11, 13, 6, 8, 9];
let sum = 0;

for (let count = 0; count < integers.length; count++) {
    if (integers[count] % 2 !== 0) {
        sum += integers[count];
    }
}

console.log("The sum of all the elements is " + sum);

