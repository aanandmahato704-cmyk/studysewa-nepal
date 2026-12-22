"""Collect candidate notice links from official public boards, without guessing dates."""
import json, re, time
from urllib.error import URLError, HTTPError
from datetime import datetime, timezone
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlencode, urljoin, urlsplit
from urllib.request import Request, urlopen

SOURCES = [
 ("Purbanchal University Faculty of Engineering", "https://pufoe.edu.np/notices-announcements/"),
 ("Purbanchal University Examination Office", "https://www.puexam.edu.np/"),
 ("Public Service Commission", "https://psc.gov.np/category/notice-advertisement"),
 ("Nepal Engineering Council", "https://nec.gov.np/notices"),
]
PATTERN = re.compile(r"notice|announcement|vacanc|recruit|exam|routine|result|advertis|admission|shortlist|interview|syllabus|सूचना|सुचना|विज्ञापन|नतिजा|परीक्षा|पदपूर्ति", re.I)
GENERIC = re.compile(r"^(notice[s]?|announcement[s]?|exam|exams schedule|exam schedule|exam routine notice|exam-center notice|exam-form notice|exam-registration notice|result[s]?|vacanc(y|ies)|read more|view|download|view / download|view all notices|all notices|थप हेर्नुहोस्|सूचना|विज्ञापन)$", re.I)
PU_EVENT = re.compile(r"/(?:index[.]php/)?(exam|result)-event-new/\d+/?$")
PU_DATE = re.compile(r"\b\d{4}[./-]\d{1,2}[./-]\d{1,2}\b")

class Links(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links=[]; self.href=None; self.parts=[]; self.row=None; self.rowlinks=[]; self.recent=[]; self.pu_card_title=None; self.pu_header=None; self.pu_card_depth=0; self.anchor_label=""
    def handle_starttag(self, tag, attrs):
        if tag == "div":
            classes = (dict(attrs).get("class") or "").split()
            if "card" in classes:
                self.pu_card_depth=1; self.pu_card_title=None
            elif self.pu_card_depth:
                self.pu_card_depth+=1
                if "card-header" in classes:
                    self.pu_header=(self.pu_card_depth,[])
        if tag == "tr": self.row=[]; self.rowlinks=[]
        if tag == "a":
            a=dict(attrs); self.href=a.get("href"); self.parts=[]; self.anchor_label=a.get("title") or a.get("aria-label") or ""
    def handle_data(self, data):
        if self.pu_header is not None: self.pu_header[1].append(data)
        if data.strip() and self.href is None: self.recent.append(data.strip()); self.recent=self.recent[-6:]
        if self.href is not None: self.parts.append(data)
        if self.row is not None: self.row.append(data)
    def handle_endtag(self, tag):
        if tag=="div" and self.pu_card_depth:
            if self.pu_header is not None and self.pu_header[0] == self.pu_card_depth:
                self.pu_card_title=" ".join(" ".join(self.pu_header[1]).split())
                self.pu_header=None
            self.pu_card_depth-=1
            if not self.pu_card_depth:
                self.pu_card_title=None; self.pu_header=None
        if tag=="a" and self.href is not None:
            title=" ".join(" ".join(self.parts).split())
            if title.lower()=="view details" and re.search(r"/(?:general|exam)-notice/\d+/?$", self.href):
                title=" ".join(" ".join(self.recent[-2:]).split())
            if title.lower()=="view details" and self.pu_card_title and PU_EVENT.fullmatch(urlsplit(self.href).path):
                title=self.pu_card_title
            if not title or GENERIC.fullmatch(title):
                title=" ".join(self.anchor_label.split()) or title
            self.links.append((self.href, title))
            if self.row is not None: self.rowlinks.append(self.href)
            self.href=None; self.parts=[]
        if tag=="tr" and self.row is not None:
            title=" ".join(" ".join(self.row).split())
            for href in self.rowlinks:
                self.links.append((href,title))
            self.row=None; self.rowlinks=[]
def domain(url):
    return (urlsplit(url).hostname or "").lower().removeprefix("www.")
def extract(name, base, resolved, parser):
    found={}
    for href,title in parser.links:
        if not href or href.startswith("#"): continue
        url=urljoin(resolved,href).split("#")[0]
        u=urlsplit(url)
        pu_board = domain(base) == "puexam.edu.np" and urlsplit(base).path.rstrip("/") in ("", "/result-event-new/all")
        if pu_board and u.netloc.lower() in ("puexam.edu.np", "www.puexam.edu.np") and PU_EVENT.fullmatch(u.path) and not u.query:
            if u.scheme == "http":
                u = u._replace(scheme="https")
                url = u.geturl()
        if u.scheme!="https" or domain(url)!=domain(base) or url.rstrip("/")==base.rstrip("/"): continue
        if u.path.rstrip("/") in ("", "/notices", "/notices-announcements", "/category/notice-advertisement", "/exam-schedule-new", "/index.php/general-notice", "/index.php/exam-notice") or u.path.startswith("/notice_new/"): continue
        # The current PU homepage links dated exam and result entries directly.
        # Do not treat menu links or undated event titles as announcements.
        if pu_board:
            event = PU_EVENT.fullmatch(u.path)
            if (not event or not PU_DATE.search(title) or u.query
                    or u.netloc.lower() not in ("puexam.edu.np", "www.puexam.edu.np")):
                continue
            title = ("Exam update: " if event.group(1) == "exam" else "Result update: ") + title
        if not 12<=len(title)<=350 or GENERIC.fullmatch(title) or not PATTERN.search(title): continue
        # Historical dates must not be presented as current announcements.
        historical=bool(re.search(r"\b20(?:[01]\d|2[0-5]|7\d|8[01])[./-]\d{1,2}[./-]\d{1,2}\b", title))
        if url not in found:
            found[url]={"title":title,"source":name,"url":url,"stale":historical}
    return list(found.values())[:18]

def collect_once(name, base):
    req=Request(base,headers={"User-Agent":"StudySewaNepalNoticeDirectory/1.0 (public notice links; daily check)"})
    with urlopen(req,timeout=20) as res:
        if domain(res.geturl()) != domain(base): raise ValueError("Unexpected redirect")
        raw=res.read(2_000_001)
        if len(raw)>2_000_000: raise ValueError("Page too large")
        parser=Links(); parser.feed(raw.decode(res.headers.get_content_charset() or "utf-8", errors="replace"))
        resolved=res.geturl()
    rows=extract(name, base, resolved, parser)
    if domain(base) == "puexam.edu.np":
        final=urlsplit(resolved)
        print(f"PU notice response: {final.hostname}{final.path} bytes={len(raw)} links={len(parser.links)} candidates={len(rows)}")
    return rows
def collect(name, base):
    for attempt in range(2):
        try:
            return collect_once(name, base)
        except HTTPError as exc:
            if exc.code not in (429, 500, 502, 503, 504) or attempt:
                raise
        except (URLError, TimeoutError):
            if attempt:
                raise
        time.sleep(4)
def extract_nec_public(payload, name):
    try:
        records = payload[0]["result"]["data"]["notices"]
    except (KeyError, IndexError, TypeError) as exc:
        raise ValueError("Unexpected NEC public notice response") from exc
    if not isinstance(records, list):
        raise ValueError("Unexpected NEC public notice records")
    found = {}
    for record in records:
        if not isinstance(record, dict) or record.get("status") != "PUBLISHED" or record.get("isDeleted") is not False:
            continue
        identifier, title, timestamp = (record.get(k) for k in ("_id", "title", "createdAt"))
        if not all(isinstance(v, str) for v in (identifier, title, timestamp)) or not re.fullmatch(r"[0-9a-f]{24}", identifier):
            continue
        title = " ".join(title.split())
        if not 12 <= len(title) <= 300 or GENERIC.fullmatch(title):
            continue
        try:
            date = datetime.fromisoformat(timestamp).date().isoformat()
        except ValueError:
            continue
        url = "https://nec.gov.np/notices/" + identifier
        found[url] = {"title": f"NEC notice ({date}): {title}", "source": name, "url": url, "stale": False}
    return list(found.values())[:18]

def collect_nec_public(name):
    query = urlencode({"batch": "1", "input": json.dumps({"0": {
        "page": 1, "limit": 10, "sortBy": "createdAt", "sortOrder": "desc"
    }})})
    url = "https://nec.gov.np/api/trpc/notice.getNoticesPublic?" + query
    request = Request(url, headers={"Accept": "application/json", "User-Agent": "StudySewaNepalNoticeDirectory/1.0 (public notice links; daily check)"})
    with urlopen(request, timeout=20) as response:
        final = urlsplit(response.geturl())
        if final.scheme != "https" or final.netloc != "nec.gov.np" or final.path != "/api/trpc/notice.getNoticesPublic":
            raise ValueError("Unexpected NEC public endpoint redirect")
        raw = response.read(2_000_001)
    if len(raw) > 2_000_000:
        raise ValueError("NEC response too large")
    return extract_nec_public(json.loads(raw), name)

def extract_psc_public(payload, name):
    try:
        category = payload["data"]["category"]
        records = payload["data"]["children"]["data"]
    except (KeyError, TypeError) as exc:
        raise ValueError("Unexpected PSC public notice response") from exc
    if not isinstance(category, dict) or category.get("slug") != "notice-advertisement" or not isinstance(records, list):
        raise ValueError("Unexpected PSC public notice records")
    found = {}
    for record in records:
        if not isinstance(record, dict) or record.get("status") != 1 or record.get("category_id") != category.get("id"):
            continue
        date, title = record.get("upload_date"), record.get("title_np") or record.get("title")
        if not isinstance(date, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date) or not isinstance(title, str):
            continue
        try:
            datetime.fromisoformat(date)
        except ValueError:
            continue
        title = " ".join(title.split())
        if not 12 <= len(title) <= 315 or GENERIC.fullmatch(title):
            continue
        files = record.get("files")
        if not isinstance(files, list):
            continue
        for file in files:
            link = file.get("location") if isinstance(file, dict) else None
            if not isinstance(link, str):
                continue
            url = urlsplit(link)
            if (url.scheme == "https" and url.netloc == "psc.gov.np" and not url.query and not url.fragment
                    and re.fullmatch(r"/site_uploads/files/[A-Za-z0-9_.-]+[.]pdf", url.path, re.I)):
                found[link] = {"title": f"PSC notice ({date}): {title}", "source": name, "url": link, "stale": False}
    return list(found.values())[:18]

def collect_psc_public(name):
    url = "https://psc.gov.np/front/category/notice-advertisement?page=1"
    request = Request(url, headers={"Accept": "application/json", "X-Requested-With": "XMLHttpRequest",
                                    "User-Agent": "StudySewaNepalNoticeDirectory/1.0 (public notice links; daily check)"})
    with urlopen(request, timeout=20) as response:
        final = urlsplit(response.geturl())
        if final.scheme != "https" or final.netloc != "psc.gov.np" or final.path != "/front/category/notice-advertisement":
            raise ValueError("Unexpected PSC public endpoint redirect")
        raw = response.read(2_000_001)
    if len(raw) > 2_000_000:
        raise ValueError("PSC response too large")
    return extract_psc_public(json.loads(raw), name)

def pufoe_document_url(link):
    if not isinstance(link, str):
        return None
    url = urlsplit(link)
    if url.scheme != "https" or url.fragment:
        return None
    if (url.netloc == "drive.google.com" and re.fullmatch(r"/file/d/[A-Za-z0-9_-]{15,}/view/?", url.path)
            and url.query in ("", "usp=sharing")):
        return url._replace(query="").geturl()
    if (url.netloc == "pufoe.edu.np" and re.fullmatch(r"/wp-content/uploads/[A-Za-z0-9_./%()-]+[.]pdf", url.path, re.I)
            and not url.query and ".." not in url.path and "%" not in url.path):
        return link
    return None

def extract_pufoe_public(data, name):
    if not isinstance(data, list):
        raise ValueError("Unexpected PU faculty public notice response")
    found = {}
    for row in data:
        if not isinstance(row, dict) or type(row.get("id")) is not int or row["id"] <= 0:
            continue
        title, timestamp = row.get("title"), row.get("date")
        link = pufoe_document_url(row.get("document"))
        if not link or not isinstance(title, str) or not isinstance(timestamp, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", timestamp):
            continue
        title = " ".join(unescape(re.sub(r"<[^>]+>", " ", title)).split())
        if not 12 <= len(title) <= 310 or GENERIC.fullmatch(title):
            continue
        try:
            date = datetime.fromisoformat(timestamp).date().isoformat()
        except ValueError:
            continue
        found.setdefault(link, {"title": f"PU engineering notice ({date}): {title}", "source": name, "url": link, "stale": False})
    return list(found.values())[:18]

def collect_pufoe_public(name):
    endpoint = "https://pufoe.edu.np/wp-json/pufoe/v1/notices"
    request = Request(endpoint, headers={"Accept": "application/json",
                                         "User-Agent": "StudySewaNepalNoticeDirectory/1.0 (public notice links; daily check)"})
    with urlopen(request, timeout=20) as response:
        final = urlsplit(response.geturl())
        if final.scheme != "https" or final.netloc != "pufoe.edu.np" or final.path != "/wp-json/pufoe/v1/notices":
            raise ValueError("Unexpected PU faculty public endpoint redirect")
        raw = response.read(2_000_001)
    if len(raw) > 2_000_000:
        raise ValueError("PU faculty response too large")
    return extract_pufoe_public(json.loads(raw), name)

def main():
    path=Path("notices.json")
    try: old=json.loads(path.read_text(encoding="utf-8")).get("items",[])
    except (OSError,ValueError): old=[]
    items=[]; states=[]
    for name,base in SOURCES:
        try:
            # The faculty publishes a separate public JSON feed. Try it first;
            # if unavailable, use the public HTML board without credentials.
            if base == "https://pufoe.edu.np/notices-announcements/":
                try:
                    rows=collect_pufoe_public(name)
                except (HTTPError, URLError, TimeoutError, ValueError) as exc:
                    print(f"::warning::PU faculty public feed unavailable: {str(exc)[:180]}")
                    rows=collect(name,base)
            else:
                rows=collect(name,base)
            if not rows and domain(base) == "puexam.edu.np":
                rows=collect(name,"https://www.puexam.edu.np/result-event-new/all")
            if not rows and base == "https://nec.gov.np/notices":
                rows=collect_nec_public(name)
            if not rows and base == "https://psc.gov.np/category/notice-advertisement":
                rows=collect_psc_public(name)
            if not rows and base == "https://pufoe.edu.np/notices-announcements/":
                rows=collect_pufoe_public(name)
            if not rows: raise ValueError("No matching notice titles; page layout may require manual review")
            items.extend(rows); states.append({"source":name,"url":base,"status":"collected","count":len(rows)})
        except Exception as exc:
            print(f"::warning::{name}: {str(exc)[:180]}")
            items.extend(dict(x,stale=True) for x in old if isinstance(x,dict) and (domain(x.get("url",""))==domain(base) or (base == "https://pufoe.edu.np/notices-announcements/" and pufoe_document_url(x.get("url")) is not None)) and urlsplit(x.get("url","")).scheme=="https" and x.get("source")==name and not GENERIC.fullmatch(x.get("title","")) and x.get("url","").rstrip("/")!= "https://www.puexam.edu.np/exam-schedule-new")
            states.append({"source":name,"url":base,"status":"unavailable or no matching links","detail":str(exc)[:180]})
        time.sleep(2)
    ok=sum(s["status"]=="collected" for s in states)
    items=list({x["url"]:x for x in items}.values())
    output={"checked_at":datetime.now(timezone.utc).isoformat(),"status":f"{ok}/{len(SOURCES)} sources yielded candidate links; publication dates not verified","sources":states,"items":items}
    if ok == 0:
        print("::warning::No official sources yielded candidate links; retained items may be stale.")
    path.write_text(json.dumps(output,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
if __name__=="__main__": main()
