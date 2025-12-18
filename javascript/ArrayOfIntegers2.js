let integers = [2, 3, 11, 13, 6, 8, 9];
let smallest = integers[0];

for (let count = 0; count < integers.length; count++) {
    if (integers[count] < smallest) {
        smallest = integers[count];
    }
}

console.log("THe smallest number is " + smallest);

