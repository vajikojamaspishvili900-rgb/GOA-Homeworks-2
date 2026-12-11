# Level 122
### 1) https://www.codewars.com/kata/554e4a2f232cdd87d9000038/train/python

def DNA_strand(dna):
    complement = {
        'A': 'T',
        'T': 'A',
        'C': 'G',
        'G': 'C'
    }
    result = ""
    for i in dna:
        result += complement[i]
    return result


### 2) https://www.codewars.com/kata/55b051fac50a3292a9000025/train/python

def filter_string(st):
    res = ""
    for i in st:
        if i.isdigit():
            res += i
    return int(res)


### 3) https://www.codewars.com/kata/54ba84be607a92aa900000f1/train/python

def is_isogram(string):
    string = string.lower()
    for i in string:
        if string.count(i) != 1:
            return False
    return True


### 4) https://www.codewars.com/kata/55de6173a8fbe814ee000061/train/python

def unused_digits(*numbers):
    nums = set("".join(map(str, numbers)))
    return ''.join(str(n) for n in range(10) if str(n) not in nums)


### 5) https://www.codewars.com/kata/57ee99a16c8df7b02d00045f/train/python

# 1.
def flatten_and_sort(array):
    lists = []
    for ar in array:
        for i in ar:
            lists.append(i)
    return sorted(lists)

# 2.
def flatten_and_sort(array):
    return sorted([i for ar in array for i in ar])



