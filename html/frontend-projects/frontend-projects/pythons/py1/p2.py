n = int(input().strip())

# If n is even, smallest multiple of both 2 and n is n itself
# If n is odd, multiply by 2
#if n % 2 == 0:
   # print(n)
#else:
   # print(n * 2)
n = int(input().strip())
if(n%2!=0):
    print("weird")
else:
    if (2<= n <=5):
        print("not weird")
    elif(6<=n<=20):
        print("weird")
    else:
        print("not weird")