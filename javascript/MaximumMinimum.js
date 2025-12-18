let integers = [15, 13, 11, 12, 19, 26, 23];
let largest = integers[0];
let smallest = integers[0];

for (let count = 0; count < integers.length; count++) {
    if (integers[count] > largest) {
        largest = integers[count];
    }
}

for (let count = 0; count < integers.length; count++) {
    if (integers[count] < smallest) {
        smallest = integers[count];
    }
}

console.log("The maximum number is  " + largest);
console.log("The minimum number is " + smallest);

