_list   = open('api_list.txt').readlines()
_method = open('api_method.txt').readlines()
_query  = open('api_query.txt').readlines()
_param  = open('api_param.txt').readlines()

if len(_list)==len(_method)==len(_query)==len(_param):
  
  for i in range(len(_list)):
    #print(f"{_list[i].strip()} {_method[i].strip()} {_query[i].strip()} {_param[i].strip()}")
    
    theAb = "  '"+_list[i].strip()+"': {\n    "+"'method': '"+_method[i].strip()+"',\n    "+"'query':  '"+_query[i].strip()+"'"
    
    
    if len(_param[i])>1:
      j=_param[i].strip('\n').split(",")
      
      theAb=theAb.__add__(",\n    'params': [\n")
      for p in j:
        theAb=theAb.__add__("      '"+p+"',\n")
      theAb=theAb.__add__("    ]")
    
    
    theAb=theAb.__add__('\n  },\n')
    print(theAb)
    
  
else:
  print('something wrong')