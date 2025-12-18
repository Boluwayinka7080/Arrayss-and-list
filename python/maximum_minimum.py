integers = [15, 13, 11, 12, 19, 26, 23]
largest = integers[0]
smallest = integers[0]

for count in range(0, len(integers)):
    if integers[count] > largest:
        largest = integers[count]

for count in range(0, len(integers)):
    if integers[count] < smallest:
        smallest = integers[count]

print("The maximum number is  " + str(largest))
print("The minimum number is " + str(smallest))

