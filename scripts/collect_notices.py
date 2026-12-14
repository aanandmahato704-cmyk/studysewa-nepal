"""Collect candidate notice links from official public boards, without guessing dates."""
import json, re, time
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen

SOURCES = [
 ("Purbanchal University Faculty of Engineering", "https://pufoe.edu.np/notices-announcements/"),
 ("Purbanchal University Examination Office", "https://puexam.edu.np/index.php/exam-notice"),
 ("Public Service Commission", "https://psc.gov.np/category/notice-advertisement"),
 ("Nepal Engineering Council", "https://www.nec.gov.np/"),
]
PATTERN = re.compile(r"notice|announcement|vacanc|recruit|exam|routine|result|advertis|सूचना|विज्ञापन|नतिजा|परीक्षा|पदपूर्ति", re.I)
GENERIC = re.compile(r"^(notice[s]?|announcement[s]?|exam|result[s]?|vacanc(y|ies)|read more|view|download|view / download|सूचना|विज्ञापन)$", re.I)
class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links=[]; self.href=None; self.parts=[]
    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self.href=dict(attrs).get("href"); self.parts=[]
    def handle_data(self, data):
        if self.href is not None: self.parts.append(data)
    def handle_endtag(self, tag):
        if tag=="a" and self.href is not None:
            self.links.append((self.href, " ".join(" ".join(self.parts).split())))
            self.href=None; self.parts=[]
def domain(url):
    return (urlsplit(url).hostname or "").lower().removeprefix("www.")
def collect(name, base):
    req=Request(base,headers={"User-Agent":"StudySewaNepalNoticeDirectory/1.0 (public notice links; daily check)"})
    with urlopen(req,timeout=20) as res:
        if domain(res.geturl()) != domain(base): raise ValueError("Unexpected redirect")
        raw=res.read(2_000_001)
        if len(raw)>2_000_000: raise ValueError("Page too large")
        parser=Links(); parser.feed(raw.decode(res.headers.get_content_charset() or "utf-8", errors="replace"))
        resolved=res.geturl()
    found={}
    for href,title in parser.links:
        if not 12<=len(title)<=240 or GENERIC.fullmatch(title) or not PATTERN.search(title): continue
        url=urljoin(resolved,href).split("#")[0]
        u=urlsplit(url)
        if u.scheme!="https" or domain(url)!=domain(base) or url.rstrip("/")==base.rstrip("/"): continue
        found[url]={"title":title,"source":name,"url":url,"stale":False}
    return list(found.values())[:18]
def main():
    path=Path("notices.json")
    try: old=json.loads(path.read_text(encoding="utf-8")).get("items",[])
    except (OSError,ValueError): old=[]
    items=[]; states=[]
    for name,base in SOURCES:
        try:
            rows=collect(name,base)
            if not rows: raise ValueError("No matching notice titles; page layout may require manual review")
            items.extend(rows); states.append({"source":name,"status":"collected","count":len(rows)})
        except Exception as exc:
            print(name, str(exc)[:250])
            items.extend(dict(x,stale=True) for x in old if x.get("source")==name)
            states.append({"source":name,"status":"unavailable or no matching links"})
        time.sleep(2)
    ok=sum(s["status"]=="collected" for s in states)
    output={"checked_at":datetime.now(timezone.utc).isoformat(),"status":f"{ok}/{len(SOURCES)} sources yielded candidate links; publication dates not verified","sources":states,"items":items}
    path.write_text(json.dumps(output,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
if __name__=="__main__": main()
