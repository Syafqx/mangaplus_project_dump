from google.protobuf.json_format import MessageToDict
import mangaplus_pb2

a = open('../testData/getTitleDetail.raw','rb').read()

m = mangaplus_pb2.Response()
m.ParseFromString(a)

print(type(m))
m = MessageToDict(m)
print(type(m))
print(m)
