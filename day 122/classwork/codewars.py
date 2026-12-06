# Level 122
### 1) https://www.codewars.com/kata/52449b062fb80683ec000024/train/python

def generate_hashtag(s):
    res = "#"
    if s == "":
        return False
    else:
        s = s.split()
        for i in s:
            res+= i.capitalize()
        if len(res) > 140:
            return False
        return res


# 2) https://www.codewars.com/kata/526dbd6c8c0eb53254000110/train/python

def alphanumeric(password: str) -> bool:
    if len(password) == 0:
        return False
    
    for i in password:
        if not i.isalpha() and not i.isdigit():
            return False
    return True

def alphanumeric(password: str) -> bool:
    return password.isalnum()


# 3) https://www.codewars.com/kata/55c04b4cc56a697bb0000048/train/python

def scramble(s1, s2):
    for i in set(s2):
        if s1.count(i) < s2.count(i):
            return False
    return True

