# 사용: python3 add_store.py "매장이름" 업종번호 휴대폰 [paid]
import sys,json,random,re,datetime,os
import pathlib;F=str(pathlib.Path(__file__).resolve().parent.parent/'moodon'/'stores.js')
def fnv(s):
    h=2166136261
    for ch in s:
        h^=ord(ch);h=(h*16777619)&0xffffffff
    n=h;d='0123456789abcdefghijklmnopqrstuvwxyz';o=''
    while True:
        o=d[n%36]+o;n//=36
        if n==0:break
    return o
L=[]
if os.path.exists(F):
    L=json.loads(open(F).read().split('=',1)[1].rstrip().rstrip(';'))
name,t,phone=sys.argv[1],int(sys.argv[2]),re.sub(r'\D','',sys.argv[3])
code=sys.argv[5] if len(sys.argv)>5 else None
used={x['hc'] for x in L}
while not code or fnv(code) in used: code=str(random.randint(1000,9999))
L.append({"n":name,"t":t,"hc":fnv(code),"hp":fnv(code+phone[-4:]),"l4":phone[-4:],"start":datetime.date.today().isoformat(),"paid":len(sys.argv)>4 and sys.argv[4]=='paid',"plan":"basic"})
open(F,'w').write('window.MOODON_REMOTE='+json.dumps(L,ensure_ascii=False)+';\n')
print(name,'코드',code)
import base64
k=base64.b64encode((code+':'+phone[-4:])[::-1].encode()).decode().replace('+','-').replace('/','_').rstrip('=')
print('사장님 전용 링크: https://chalkakhome.com/moodon/player.html?k='+k)
