import main

a = main.protobufParser(open('./testData/'+'getTitleDetail.raw','rb').read(),1)

print(str(a)[:10000])

#d = a['success']['titleDetailView']
#title_name = d['title']['name']
#author     = d['title']['author']
#overview   = d['overview']

#print(title_name)
#print(author)
#print(overview)


#for i in d['chapterListGroup']:
#  first = i.get('firstChapterList')
#  mid   = i.get('midChapterList')
#  last  = i.get('lastChapterList')
#  
#  if(first!=None):
#    for j in first:
#      print(j['chapterId'])
#      print(j['subTitle']+'\n')
#  if(mid!=None):
#    for j in mid:
#      print(j['chapterId'])
#      print(j['subTitle']+'\n')
#  if(last!=None):
#    for j in last:
#      print(j['chapterId'])
#      print(j['subTitle']+'\n')