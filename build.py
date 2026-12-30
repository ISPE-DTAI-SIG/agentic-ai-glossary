"""Regenerate the static site from the public entry list and dated notes."""
from pathlib import Path
import json,html,zipfile,datetime,hashlib
root=Path(__file__).resolve().parent
src=root
raw=(root/'lexicon.js').read_text(encoding='utf8')
items=json.loads(raw.split('=',1)[1].strip().removesuffix(';'))
if not items or len({e['id'] for e in items})!=len(items): raise ValueError('Missing entries or duplicate IDs')
editions=json.loads((src/'editions.json.tmpl').read_text())
dates=[datetime.date.fromisoformat(row['date']) for row in editions]
if dates!=sorted(set(dates),reverse=True):raise ValueError('Use unique dates, newest first')
date=dates[0]
history=''
for row,d in zip(editions,dates):
    history+=f'<article><h2>Working draft · {d:%d %B %Y}</h2><p>{html.escape(row["summary"])}</p></article>'
cache=hashlib.sha256(b''.join((root/f).read_bytes() for f in ('lexicon.js','app.js','styles.css'))).hexdigest()[:12]
values=dict(count=len(items),categories=len(set(e['category'] for e in items)),date=date.strftime('%d %B %Y'),iso=date.isoformat(),year=date.year,cache=cache,history=history)
def render(name):
    s=(src/(name+'.tmpl')).read_text(encoding='utf8')
    for k,v in values.items():s=s.replace('{{'+k+'}}',str(v))
    return s
md=[render('lexicon.md').rstrip()]
for item in items:
 links=' · '.join(tag+': ['+title.replace('[','(').replace(']',')')+']('+url.replace('(','%28').replace(')','%29')+')' for tag,title,url in item['refs'])
 md+=['## '+item['term'],'ID '+item['id']+' · '+item['category'],item['definition'],'**Application in pharmacoepidemiology**  \n'+item['application'],links]
(root/'lexicon.md').write_text('\n\n'.join(md)+'\n',encoding='utf8')
for name in ('index.html','versions.html','about.html','llms.txt','SKILL.md'):
    (root/name).write_text(render(name),encoding='utf8')
with zipfile.ZipFile(root/'pharmacoepi-ai-lexicon.zip','w') as z:
    for f in ('SKILL.md','lexicon.md'):
        z.writestr(zipfile.ZipInfo('pharmacoepi-ai-lexicon/'+f),(root/f).read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
print(values['count'],cache)
