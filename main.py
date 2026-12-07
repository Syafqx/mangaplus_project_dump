# external dependency
#   requests
#   protobuf

import requests
import re
import os

import sys
import time

from google.protobuf.json_format import MessageToDict
from proto import mangaplus_pb2


# API variable
api_url    = 'https://jumpg-api.tokyo-cdn.com/api/'
assets_url = 'https://jumpg-assets.tokyo-cdn.com/'
lang       = 'eng'
clang      = 'eng'     # Client language
phone_os   = 'android'
os_ver     = 30        # Your Android SDK version, just google it
app_ver    = 215       # Adjust this value if it returning outdated app error
secret     = 0         # We'll run <getSecret> to get this value later on

#api_url = 'http://0.0.0.0:29592/' # Temporary debuging


"""
 method      option                    api query
------------------------------------------------------------
  PUT    fetchNewSecret     - /register?
  GET    fetchLanguages     - /language
  GET    fetchCommentList   - /comment?chapter_id
  GET    fetchSubscribeList - /title_list/bookmark
  DELETE unSubscribeTitle   - /title_list/bookmark?title_id
  PUT    subscribeTitle     - /title_list/bookmark?title_id
  GET    fetchAllTitles     - /title_list/allV2
  GET    fetchTitleDetail   - /title_detailV3?
  GET    fetchTopData       - /web/web_homeV4 !uncomplete
  GET    fetchViewerData    - /manga_viewer? (refer to txt)
  PUT    likeComments       - /comment_like?comment_id
  DELETE unlikeComments     - /comment_like?comment_id
"""
#API_CONFIG = {
#  'fetchNewSecret'    : {
#    'method': 'PUT',
#    'url'   : api_url+'register',
#    'params': ['device_token',
#               'security_key']
#  },
#  'fetchLanguages'    : {
#    'method': 'GET',
#    'url'   : api_url+'language'
#  },
#  'fetchCommentList'  : {
#    'method': 'GET',
#    'url'   : api_url+'comment',
#    'params': ['chapter_id']
#  },
#  'fetchSubscribeList': {
#    'method': 'GET',
#    'url'   : api_url+'title_list/bookmark'
#  },
#  'unSubscribeTitle'  : {
#    'method': 'DELETE',
#    'url'   : api_url+'title_list/bookmark',
#    'params': ['title_id']
#  },
#  'subscribeTitle'    : {
#    'method': 'PUT',
#    'url'   : api_url+'title_list/bookmark',
#    'params': ['title_id']
#  },
#  'fetchAllTitles'    : {
#    'method': 'GET',
#    'url'   : api_url+'title_list/allV2'
#  },
#  'fetchTitleDetail'  : {
#    'method': 'GET',
#    'url'   : api_url+'title_detailV3',
#    'params': ['title_id',
#               'lang']
#  },
#  'fetchViewerData'   : {
#    'method': 'GET',
#    'url'   : api_url+'manga_viewer',
#    'params': ['chapter_id',
#               'split',
#               'img_quality',
#               'ticket_reading',
#               'free_reading',
#               'subscription_reading',
#               'viewer_mode']
#  },
#  'likeComments'      : {
#    'method': 'PUT',
#    'url'   : api_url+'comment_like?comment_id',
#    'params': ['comment_id']
#  },
#  'unlikeComments'    : {
#    'method': 'DELETE',
#    'url'   : api_url+'comment_like?comment_id',
#    'params': ['comment_id']
#  }
#}

API_CONFIG = {
  'addFavorited': {
    'method': 'PUT',
    'query':  'title_list/bookmark',
    'params': [
      'title_id',
    ]
  },

  'banComment': {
    'method': 'DELETE',
    'query':  'comment',
    'params': [
      'comment_id',
    ]
  },

  'deleteFavorited': {
    'method': 'DELETE',
    'query':  'title_list/bookmark',
    'params': [
      'title_id',
    ]
  },

  'deletePushToken': {
    'method': 'DELETE',
    'query':  'push_token'
  },

  'getAdTapLog': {
    'method': 'GET',
    'query':  'ad_tap_log',
    'params': [
      'chapter_id',
      'token',
      'type',
    ]
  },

  'getAllTitles': {
    'method': 'GET',
    'query':  'title_list/all_v2'
  },

  'getBannerTapLog': {
    'method': 'GET',
    'query':  'banner_tap_log',
    'params': [
      'banner_id',
    ]
  },

  'getComments': {
    'method': 'GET',
    'query':  'comment',
    'params': [
      'chapter_id',
    ]
  },

  'getFavorited': {
    'method': 'GET',
    'query':  'title_list/bookmark'
  },

  'getFreeViewTitles': {
    'method': 'GET',
    'query':  'title_list/free_titles'
  },

  'getHistory': {
    'method': 'GET',
    'query':  'title_list/history',
    'params': [
      'lang',
      'clang',
    ]
  },

  'getMangaData': {
    'method': 'GET',
    'query':  'manga_viewer',
    'params': [
      'chapter_id',
      'split',
      'img_quality',
      'ticket_reading',
      'free_reading',
      'subscription_reading',
      'viewer_mode',
      'clang',
    ]
  },

  'getPopupTapLog': {
    'method': 'GET',
    'query':  'popup_tap_log',
    'params': [
      'popup_id',
    ]
  },

  'getProfileIcons': {
    'method': 'GET',
    'query':  'profile'
  },

  'getPublisherNewsList': {
    'method': 'GET',
    'query':  'publisher_news_list',
    'params': [
      'publisher_id',
      'lang',
    ]
  },

  'getRankingV2': {
    'method': 'GET',
    'query':  'title_list/rankingV2',
    'params': [
      'lang',
      'type',
      'clang',
    ]
  },

  'getSearchTitles': {
    'method': 'GET',
    'query':  'title_list/search',
    'params': [
      'lang',
      'clang',
    ]
  },

  'getSettings': {
    'method': 'GET',
    'query':  'settings_v2',
    'params': [
      'lang',
      'viewer_mode',
      'clang',
    ]
  },

  'getSubscription': {
    'method': 'GET',
    'query':  'subscription'
  },

  'getTicketTitles': {
    'method': 'GET',
    'query':  'title_list/ticket_titles'
  },

  'getTitleDetail': {
    'method': 'GET',
    'query':  'title_detailV3',
    'params': [
      'title_id',
      'lang',
      'clang',
    ]
  },

  'getUpdates': {
    'method': 'GET',
    'query':  'home_v4',
    'params': [
      'lang',
      'viewer_mode',
      'clang',
    ]
  },

  'initApp': {
    'method': 'GET',
    'query':  'init_v2'
  },

  'likeComment': {
    'method': 'PUT',
    'query':  'comment_like',
    'params': [
      'comment_id',
    ]
  },

  'postComment': {
    'method': 'POST',
    'query':  'comment',
    'params': [
      'chapter_id',
      'body',
    ]
  },

  'postPushToken': {
    'method': 'POST',
    'query':  'push_token',
    'params': [
      'push_token',
    ]
  },

  'register': {
    'method': 'PUT',
    'query':  'register',
    'params': [
      'device_token',
      'security_key',
    ]
  },

  'setSubscription': {
    'method': 'PUT',
    'query':  'subscription',
    'params': [
      'purchase_data',
      'signature',
    ]
  },

  'setSubscriptionRestore': {
    'method': 'PUT',
    'query':  'subscription_restore',
    'params': [
      'purchase_data',
      'signature',
    ]
  },

  'unlikeComment': {
    'method': 'DELETE',
    'query':  'comment_like',
    'params': [
      'comment_id',
    ]
  },

  'updateProfile': {
    'method': 'POST',
    'query':  'profile',
    'params': [
      'icon_id',
      'name',
    ]
  }
}




def printc(text,color,end='\n'):
  colors = {'grey'  : 90,
            'red'   : 91,
            'green' : 92,
            'yellow': 93,
            'purple': 94,
            'pink'  : 95,
            'cyan'  : 96}
  print(f"\033[0{colors[color]}m{text}\033[0m",end=end)


###################### secret #######################
def getSecret():
  print('[Getting secret...]  ',end='')
  
  # Looking for existing secret.txt
  if(os.listdir('./').__contains__('secret.txt')):
    printc('found secret.txt','green')
    secret = open('./secret.txt').read()
    
    # Validate secret format (16 bytes hex string)
    print('[Getting secret...]  ',end='')
    if(re.fullmatch('^[0-9a-f]{32}$', secret)!=None):
      printc('secret format is valid','green')
      return secret
      
      # Finally, checking it with API it valid or just a random
      print('[Verifying secret with API...]  ')
      apiCall()
    else:
      printc('secret format is invalid','yellow')
      return genSecret()
  else:
    printc('secret.txt not found','yellow')
    return genSecret()


def genSecret():
  import secrets
  import hashlib

  print('[Generating secret...]  preparing device_token and security_key')
  device_token = secrets.token_hex(16)
  security_key = hashlib.md5((device_token+'4Kin9vGg').encode()).hexdigest()

#  print(device_token)
#  print(security_key)
#  print('4Kin9vGg')

  print('[Generating secret...]  sending PUT request to API...')
  
  # only for debugging, will fix it later
  data =  apiCall(option='register', params={'device_token':device_token, 'security_key':security_key})
  data = protobufParser(data)
  if data.__contains__('error'):
    printc('protobuf response is error','red')
    exit(1)
  secret = data['success']['registerationData']['deviceSecret']
  with open('./secret.txt','w') as f:
    f.write(secret)
  return secret
###################### api #######################
def apiCall(option: str = None,
            params: dict = None,
            secret: str = None,):
  # -----
  def updateParam(d=None, secret=None):
    default_params = {  'os'     : phone_os,
               'os_ver' : os_ver,
               'app_ver': app_ver
    }
    if(d != None):
      new_params = d
      new_params.update(default_params)
    else:
      new_params = default_params
    
    #  drop the secret if it calling 'register' option if presented.
    #  since 'register' option is used for getting secret,
    #  it doesn't make sense to include it. and thus, it dropped
    if(secret!=None) and (option!='register'):
      new_params['secret'] = secret
    return new_params
  # -----
  
  
  config = API_CONFIG.get(option)
  if(config==None):
    print('[Debug error]  ',end='')
    printc(f'invalid option <{option}> were given to apiCall()','red')
    return None
  
  # Making sure secret is included except for register
  if(secret==None and option!='register'):
    print('[Debug error]  ',end='')
    printc(f'<{option}> need secret','red')
    return None
  
  
  # Some parameters handling if required
  if('params' in config):
    if(params==None):
      print('[Debug error]  ',end='')
      printc(f'<{option}> expecting parameter, but none were given','red')
      return None
    
    # Checking for any invalid param that were passed to apiCall
    for param in params:
      if(param not in config['params']):
        print('[Debug error]  ',end='')
        printc(f'"{param}" is invalid parameter for <{option}>','red')
        return None
    
    # Checking for missing parameter
    for param in config['params']:
      if(param not in params):
        print('[Debug error]  ',end='')
        printc(f'<{option}> missing required parameter: {param}','red')
        return None
    params = updateParam(params, secret)
  else:
    params = updateParam(secret=secret)
  
  method = config['method']
  url    = api_url+config['query']
  
  s = requests.Session()
  s.headers.pop('Connection')
  s.headers.update({'User-Agent':'okhttp/4.12.0'})
  
  print('[API call]  sending '+option+'... ',end='')
  
  resp = ''
  if(config['method']=='GET'):
    resp = s.get(url, params=params)
  elif(config['method']=='PUT'):
    resp = s.put(url, params=params)
  elif(config['method']=='DELETE'):
    resp = s.delete(url, params=params)
  elif(config['method']=='POST'):
    resp = s.post(url, params=params)
  else:
    print('\n[Debug error]  ',end='')
    printc(f'"{config["method"]}" is invalid method','red')
  
  if(resp.status_code == 200):
    printc('200 OK','green')
    return resp.content
  else:
    printc(str(resp.status_code),'red')
    printc('[Warning] The content of returned Response.content from this function might be unpredictable, proceed with caution','yellow')
    return resp.content
    
#--- wrapper for apiCall() ---#
#addFavorited
#banComment
#deleteFavorited
#deletePushToken
#getAdTapLog
#getAllTitles !!
#getBannerTapLog
#getComments
#getFavorited
#getFreeViewTitles
#getHistory
def getMangaData(chapter_id = None,
                 split = 'yes',
                 img_quality = 'super_high',
                 ticket_reading = 'no',
                 free_reading = 'no',
                 subscription_reading = 'yes',
                 viewer_mode = 'vertical',
                 clang = clang,
                 secret = None,
                 
                 parseOnly = False,
                 serialized = None):
  params = {
    'chapter_id'          : chapter_id,
    'split'               : split,
    'img_quality'         : img_quality,
    'ticket_reading'      : ticket_reading,
    'free_reading'        : free_reading,
    'subscription_reading': subscription_reading,
    'viewer_mode'         : viewer_mode,
    'clang'               : clang
  }
  
  if(chapter_id==None and not parseOnly):
    printc('[Debug error]  getMangaData() need chapter_id', 'red')
    return None
  if(secret==None and not parseOnly):
    printc('[Debug error]  getMangaData() need secret', 'red')
    return None
  
  if(parseOnly):
    if(serialized==None):
      printc('[Debug error]  you need to supply serialized argument if you set parseOnly True')
      return None
    data = protobufParser(serialized)
  else:
    data = protobufParser(apiCall('getMangaData',params,secret))
  
  chapter_name = ''
  links        = []
  for i in data['success']['mangaViewer']['pages']:
    if i.__contains__('mangaPage'):
      links.append(i['mangaPage']['imageUrl'])
    if i.__contains__('lastPage'):
      chapter_name = i['lastPage']['currentChapter']['subTitle']
      break

  return chapter_name,links
  
  
  
#getPopupTapLog
#getProfileIcons
#getPublisherNewsList
#getRankingV2
#getSearchTitles
#getSettings
#getSubscription
#getTicketTitles
def getTitleDetail(title_id = None,
                   lang = lang,
                   clang = clang,
                   secret = None,
                 
                   parseOnly = False,
                   serialized = None):
  params = {
    'title_id': title_id,
    'lang'    : lang,
    'clang'   : clang
  }
  
  if(title_id==None and not parseOnly):
    printc('[Debug error]  getMangaData() need chapter_id', 'red')
    return None
  if(secret==None and not parseOnly):
    printc('[Debug error]  getMangaData() need secret', 'red')
    return None
  
  if(parseOnly):
    if(serialized==None):
      printc('[Debug error]  you need to supply serialized argument if you set parseOnly True')
      return None
    data = protobufParser(serialized)
  else:
    data = protobufParser(apiCall('getTitleDetail',params,secret))
  
  d = data['success']['titleDetailView']
  title_name = d['title']['name']
  author     = d['title']['author']
  overview   = d['overview']
  
  chapter_ids = []
  chapter_names = []
  for i in d['chapterListGroup']:
    first = i.get('firstChapterList')
    mid   = i.get('midChapterList')
    last  = i.get('lastChapterList')
    
    if(first!=None):
      for j in first:
        chapter_ids.append(j['chapterId'])
        #chapter_names.append(j['subTitle'])
        chapter_names.append(j['name'])
    if(mid!=None):
      for j in mid:
        chapter_ids.append(j['chapterId'])
        #chapter_names.append(j['subTitle'])
        chapter_names.append(j['name'])
    if(last!=None):
      for j in last:
        chapter_ids.append(j['chapterId'])
        #chapter_names.append(j['subTitle'])
        chapter_names.append(j['name'])
  
  return title_name,author,overview,chapter_ids,chapter_names
  
#getUpdates
#initApp
#likeComment
#postComment
#postPushToken
#register
#setSubscription
#setSubscriptionRestore
#unlikeComment
#updateProfile


###################### protobuf #######################
def protobufParser(serialized, a=None):
  m = mangaplus_pb2.Response()
  m.ParseFromString(serialized)
  
  if(a!=None):
    return m
  else:
    m = MessageToDict(m)
    return m


##################### download media ########################
def downloadImage(links: list, chapter_name, directory):
  s = requests.Session()
  s.headers.pop('Connection')
  s.headers.update({'User-Agent':'Dalvik/2.1.0 (Linux; Android 11; SM-A105G Build/RP1A.200720.012)'})
  
 
  
  print('  Downloading '+chapter_name+'...')
  
  for i in range(len(links)):
    image = s.get(links[i]).content
    with open(directory+'/'+str(i+1)+'.webp','wb') as f:
      f.write(image)
    
    print('    '+str(i+1)+' out of '+str(len(links)))
  print()
    



########################################## 
if(__name__=='___main__'):
  secret = 'f9b79e52891e1aad5138badd314de411' # only for debug
  secret = '357504d77d7b50f5d6e8a9bf2a28b803'
  _option = sys.argv[1]
  _params = []
  
  if(_option not in API_CONFIG):
    print(_option+' is not in API_CONFIG')
    exit(0)
  config=API_CONFIG[_option]
  
  for i in sys.argv[2:]:
    _params.append(i)
    
  if('params' in config):
    param = config['params']
    params = {}
    
    if(len(param) != len(_params)):
      print('number of parameters is mismatched!')
      print(f'expecting {len(config["params"])}, but {len(_params)} are given')
      exit()
      
    for i in range(len(_params)):
      params[param[i]] = _params[i]
      
    print(params)
    serialized = apiCall(_option,params,secret)
  else:
    serialized = apiCall(_option,None,secret)

  print('\n\n'+str(protobufParser(serialized)))
  
  with open('./testData/'+time.ctime()+' - '+_option,'wb') as f:
      f.write(serialized)
