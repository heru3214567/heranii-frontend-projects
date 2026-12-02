#for num in range(10, 14):
     #for i in range(2, num):
       #if num%i == 1:
          #print(num)
          #break
#g=["heru",7,9.9,"nani"]


#if "heru" in g:
   # print("yes")
#s=["nati",8,9,0.9]
#k=s+g
#print(k)
x=int(input())
y=int(input())
z=int(input())
n=int(input())
result = [[i, j, k]
          for i in range(x + 1)
          for j in range(y + 1)
          for k in range(z + 1)
          if i + j + k != n]

print(result)
     