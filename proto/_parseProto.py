rawJS = open('./proto.js').readlines()

startM      = '    (e.'
startD      = '        (e.decode = '
endD        = '        }),'
startNM     = '        (e.' # would conflicted with startD, fix it
startND     = '            (e.decode = '
endND       = '            }),'
endNM       = '        })()),'
endM        = '    })()),'

startM_tail = ' = (function () {'


onM  = False
onD  = False
onNM = False
onND = False

nameM  = ''
nameNM = ''
fieldType = []
fieldName = []
fieldNumb = []
fieldReap = []


k=0
for l in rawJS:
#   Get message name
  k+=1
  if l[:len(startM)] == startM:
    onM=True
    nameM=l[len(startM):l.find(startM_tail)]
    print('message '+nameM+' {')
  elif l[:len(endM)] == endM:
    onM=False
    print('}\n')
  
#   Define decode
  elif l[:len(startD)] == startD:
    onD=True
  elif l[:len(endD)] == endD and onD: # !!!!!!!
    for i in range(len(fieldName)):
      print(f'  {fieldReap[i]}{fieldType[i]} {fieldName[i]} = {fieldNumb[i]};')
    
    onD=False
#     Reset all field when approaching end decode
    fieldType = []
    fieldName = []
    fieldNumb = []
    fieldReap = []
    #print("\033[093mfield cleared\033[0m")
    
#   Append field number with case
  elif l.__contains__('case ') and onD:
    fieldNumb.append(l[l.find('case ')+5:l.find(':')])
#   Append field name with n.xxx 
  elif l.__contains__(' n.') and onD:
    if l.__contains__('.push('):
      fieldName.append(l[l.find('(n.')+3:l.find(' && ')])
      fieldReap.append('repeated ')
    else:
      fieldName.append(l[l.find(' n.')+3:l.find(' = ')])
      fieldReap.append('')
    
#    Append field type
    if l.__contains__('_.Proto.'):
      fieldType.append(l[l.find('_.Proto.')+8:l.find('.decode(')])
    else:
      fieldType.append(l[l.find('e.')+2:l.find('()')])
  
  
  
  
  
 #  Get nested message name
  elif l[:len(startNM)]==startNM and l.__contains__(startM_tail):
    onNM=True
    nameNM=l[len(startNM):l.find(startM_tail)]
    print('  message '+nameNM+' {')
    #print('\033[092minside nested\033[0m')
  elif l[:len(endNM)] == endNM:
    onNM=False
    print('  }')
  
 #  Define decode
  elif l[:len(startND)] == startND:
    onND=True
  elif l[:len(endND)] == endND and onND: # !!!!!!!
    for i in range(len(fieldName)):
      print(f'    {fieldReap[i]}{fieldType[i]} {fieldName[i]} = {fieldNumb[i]};')
    
    onND=False
 #    Reset all field when approaching end decode
    fieldType = []
    fieldName = []
    fieldNumb = []
    fieldReap = []
    #print("\033[093mfield cleared\033[0m")
    
 #  Append field number with case
  elif l.__contains__('case '):
    fieldNumb.append(l[l.find('case ')+5:l.find(':')])
 #  Append field name with n.xxx 
  elif l.__contains__(' n.'):
    if l.__contains__('.push('):
      fieldName.append(l[l.find('(n.')+3:l.find(' && ')])
      fieldReap.append('repeated ')
    else:
      fieldName.append(l[l.find(' n.')+3:l.find(' = ')])
      fieldReap.append('')
    
 #   Append field type
    if l.__contains__('_.Proto.'):
      fieldType.append(l[l.find('_.Proto.')+8:l.find('.decode(')])
    else:
      fieldType.append(l[l.find('e.')+2:l.find('()')])