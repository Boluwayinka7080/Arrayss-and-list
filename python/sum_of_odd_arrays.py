integers = [2, 3, 11, 13, 6, 8, 9]
sum = 0

for count in range(0, len(integers)):
    if integers[count] % 2 != 0:
        sum += integers[count]

print("The sum of all the elements is " + str(sum))

