from pathlib import Path
import json
pairs={
'light':[('#0f131a','#f7f8fa'),('#0f131a','#ffffff'),('#4d5666','#f7f8fa'),('#4d5666','#ffffff'),('#4d5666','#eef1f5'),('#1835bf','#ffffff'),('#1e40e6','#ffffff'),('#1e40e6','#f7f8fa'),('#1835bf','#e8eeff'),('#13286b','#dce6ff'),('#ffffff','#1e40e6'),('#b42318','#ffffff')],
'dark':[('#f3f5f8','#07090d'),('#f3f5f8','#0e1117'),('#9aa4b5','#07090d'),('#9aa4b5','#0e1117'),('#9aa4b5','#161b24'),('#a8c3ff','#13203b'),('#7aa2ff','#07090d'),('#7aa2ff','#0e1117'),('#7aa2ff','#161b24'),('#070d1a','#7aa2ff'),('#ff9fa9','#0e1117')],
'product-kit-light':[('#067647','#ecfdf3'),('#93370d','#fffaeb'),('#b42318','#fef3f2'),('#175cd3','#eff8ff'),('#5f6368','#ffffff'),('#5f6368','#f6f6f5')],
'product-kit-dark':[('#75e0a7','#0b2a1c'),('#fec84b','#2b1d06'),('#fda29b','#2e1110'),('#84caff','#0b2140'),('#a1a1aa','#141416'),('#a1a1aa','#0a0a0a'),('#0a0a0a','#fda29b')],
'fixture':[('#49291f','#f1e5d5'),('#6c4939','#f1e5d5'),('#6c4939','#fffbf4')]}
def lum(s):
 c=[int(s[i:i+2],16)/255 for i in (1,3,5)];c=[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in c];return sum(x*w for x,w in zip(c,[.2126,.7152,.0722]))
rows=[]
for theme,ps in pairs.items():
 for fg,bg in ps:
  a,b=sorted([lum(fg),lum(bg)]);v=(b+.05)/(a+.05);rows.append({'theme':theme,'fg':fg,'bg':bg,'ratio':round(v,2),'threshold':4.5,'pass':v>=4.5})
for fg,bg in [('#1e40e6','#f7f8fa'),('#1e40e6','#ffffff'),('#8cb0ff','#07090d'),('#8cb0ff','#161b24')]:
 a,b=sorted([lum(fg),lum(bg)]);v=(b+.05)/(a+.05);rows.append({'theme':'focus','fg':fg,'bg':bg,'ratio':round(v,2),'threshold':3,'pass':v>=3})
Path('review/contrast.json').write_text(json.dumps(rows,indent=2)+'\n');fails=[x for x in rows if not x['pass']];print(json.dumps({'tested_pairs':len(rows),'failures':fails,'scope':'Opaque text/focus token pairs, not a complete accessibility audit.'},indent=2));raise SystemExit(bool(fails))
