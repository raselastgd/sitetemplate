from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit,parse_qs,unquote
import json,os
os.chdir(Path(__file__).resolve().parent)
cache=json.load(open('har-cache/index.json'))
class Handler(SimpleHTTPRequestHandler):
 def do_GET(self):
  p=urlsplit(self.path); q=parse_qs(p.query)
  if p.path=='/_next/image' and 'url' in q:
   u=urlsplit(q['url'][0]); self.path='/'+(u.netloc+'/' if u.netloc else '')+u.path.lstrip('/')
  elif '_rsc' in q:
   key='https://www.probeyservices.tech'+self.path
   if key in cache:
    c=cache[key]; b=Path('har-cache',c['file']).read_bytes();self.send_response(200);self.send_header('Content-Type',c['mime']);self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b);return
  elif not Path(unquote(p.path).lstrip('/')).exists() and Path(unquote(p.path).lstrip('/')+'.html').is_file(): self.path=p.path+'.html'
  return super().do_GET()
ThreadingHTTPServer(('127.0.0.1',8000),Handler).serve_forever()
