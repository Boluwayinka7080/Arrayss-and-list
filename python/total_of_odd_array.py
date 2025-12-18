integers = [11, 12, 15, 18, 22, 27, 33]
count = 0
amount = 0

for count in range(0, len(integers)):
    if integers[count] % 2 != 0:
        amount += 1
    # integers[count] += 1

print(amount)

