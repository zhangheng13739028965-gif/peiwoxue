"""原创数轴讲解动画（静音）生成器。需要 Python 3、Pillow、FFmpeg 和本机合法使用的中文字体。
用法：python render_number_line.py --font 路径/中文字体 --output number-line.mp4
不分发字体，不访问网络，不需要 Windows 语音组件。
"""
from pathlib import Path
import argparse, subprocess as s, math
from PIL import Image, ImageDraw, ImageFont
parser=argparse.ArgumentParser()
parser.add_argument('--font',required=True)
parser.add_argument('--output',default='number-line.mp4')
args=parser.parse_args(); font_path=args.font
caps=['从零看方向：加正数向右，加负数向左。','负二加五：先站在负二，再向右走五格。','负二加五等于三。减负数呢？','二减负三，减去负三等于加上三。','从二向右走三格，落在五。不是向左走。','练一练：负四减负七。你从哪出发，往哪走？']
frames=[141, 141, 116, 120, 156, 167]
W,H=960,540
ink='#1d2949'; muted='#4f6584'; teal='#176c5f'; blue='#2765d7'; red='#a83f55'
F={k:ImageFont.truetype(font_path,k) for k in (18,21,23,25,28,30,32,36,46,54,60)}
def draw(i,t):
 im=Image.new('RGB',(W,H),'#eaf0fb'); d=ImageDraw.Draw(im)
 def text(x,y,v,k,c=ink,a='lm'):d.text((x,y),v,font=F[k],fill=c,anchor=a)
 def box(co,c,r=20):d.rounded_rectangle(co,r,fill=c)
 def arr(x,y,e,c,n=6):
  d.line((x,y,e,y),fill=c,width=n)
  if abs(e-x)>12:
   q=1 if e>x else -1; d.polygon([(e,y),(e-q*14,y-8),(e-q*14,y+8)],fill=c)
 def dot(x,y,c): d.ellipse((x-10,y-10,x+10,y+10),fill=c,outline='white',width=3)
 def num(k):return str(k).replace('-','−')
 def f(k):return 474+48*k
 d.rectangle((0,0,W,86),fill='#172641'); text(46,44,'陪我学  /  数学动手实验',28,'#ecf4ff');text(911,44,f'{i+1:02d} / 06',21,'#bad3ff','rm')
 box((39,109,921,449),'white')
 chips=['认识方向','先找起点','读出新位置','把减法改写','用方向检验','换题自己试']
 exp=['加正数 →   加负数 ←','−2 + 5','−2 + 5 = 3','2 − (−3)  →  2 + 3','2 + 3 = 5','−4 − (−7) = ?']
 text(76,143,chips[i],23,muted); text(480,210,exp[i],54,ink,'mm')
 y=324; arr(f(-8),y,f(8)+24,'#8494ad',4)
 for k in range(-7,8):
  xx=f(k); d.line((xx,y-8,xx,y+8),width=3 if k==0 else 2,fill=ink if k==0 else muted)
  text(xx,y+31,num(k),21,ink if k==0 else muted,'mm')
 u=max(0,min(1,(t-.14)/.67));u=u*u*(3-2*u)
 if i==0:
  arr(f(0),y-38,f(3*u),teal);arr(f(0),y-38,f(-3*u),blue);dot(f(0),y,ink)
 elif i in (1,2,4):
  a,b=(-2,3) if i in (1,2) else (2,5)
  now=a+(b-a)*(u if i in (1,4) else 1)
  arr(f(a),y-38,f(now),teal);dot(f(a),y,blue);dot(f(now),y,teal)
  if i!=1: text(f(b),y-37,str(b),25,teal,'mm')
 elif i==3:
  dot(f(2),y,blue); arr(f(2),y-38,f(2+3*u),teal)
  text(480,407,'减去一个数 = 加上它的相反数',28,teal,'mm')
 else:
  dot(f(-4),y,blue);text(f(-4),y-48,'起点',25,blue,'mm');text(480,405,'先改写，再决定方向。',28,muted,'mm')
 d.rectangle((0,464,W,H),fill='#172641');text(480,501,caps[i],28,'#ffffff','mm');d.rectangle((0,535,round(W*(i+t)/6),539),fill='#83aefe')
 return im

enc=s.Popen(['ffmpeg','-v','error','-n','-f','rawvideo','-pix_fmt','rgb24','-s','960x540','-r','24','-i','-','-c:v','libx264','-threads','4','-preset','veryfast','-crf','18','-pix_fmt','yuv420p','-an','-movflags','+faststart',str(Path(args.output))],stdin=s.PIPE)
for i,n in enumerate(frames):
 for k in range(n): enc.stdin.write(draw(i,k/max(n-1,1)).tobytes())
enc.stdin.close()
if enc.wait()!=0: raise SystemExit('FFmpeg failed')
