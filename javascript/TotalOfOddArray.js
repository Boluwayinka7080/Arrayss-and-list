let integers = [11, 12, 15, 18, 22, 27, 33];
let count = 0;
let amount = 0;

for (count = 0; count < integers.length; count++) {
    if (integers[count] % 2 !== 0) {
        amount++;
    }
    // integers[count]++;
}

console.log(amount);

