a = open('proto.js','r').readlines()

inOperation = False
isMessage   = False
currentFunc = ''

i=0
j=0
for x in a:
  if x[:7]=='    (e.':
    inOperation = True
    currentFunc = x[7:x.find(' = ')]
  elif x[:10]=='    })()),':
    inOperation = False
    isMessage   = False
    
    print(f"{currentFunc}{' '*(30-len(currentFunc))}{j}")
    j=0
  
  if x.__contains__('(e.decode = ') and inOperation:
    j+=1