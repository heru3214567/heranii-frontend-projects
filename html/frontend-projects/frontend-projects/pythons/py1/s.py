import math

#a=int(input())
#b=int(input())
#m = int(input())

#print(pow(a,b))
#print(pow(a,b,m))
#for n in range(m):
   # print(n ** 2)
def long(strs):
    if not strs:
        return ""
    prefix = strs[0]
    for s in strs[1:]:
        while not s.startswith(prefix):
            prefix = prefix[:-1]
            if not prefix:
                return ""
    return prefix


a = ["heran", "henn", "henan"]
print(long(a))  # Output: "he"

