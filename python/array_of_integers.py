integers = [2, 3, 11, 13, 6, 8, 9]
smallest = integers[0]

for count in range(0, len(integers)):
    if integers[count] < smallest:
        smallest = integers[count]

print("THe smallest number is " + str(smallest))

