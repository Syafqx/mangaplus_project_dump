import main
import sys


for i in range(int(sys.argv[1])):
  sec = main.genSecret()
  sec = sec[len(sec)-32:].decode()
  print(sec)
  params = {"comment_id":8934661}
  main.apiCall('likeComment',params,sec)
  print()

  with open('./bulk_secret.txt','a') as f:
    f.write(sec+'\n')
