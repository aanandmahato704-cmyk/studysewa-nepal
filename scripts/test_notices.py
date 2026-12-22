import unittest
from collect_notices import Links, extract, extract_nec_public, extract_psc_public, extract_pufoe_public
class ExtractTests(unittest.TestCase):
    def test_specific_links_only(self):
        base="https://www.puexam.edu.np/notice_new/all-notice/2026?off=0"
        p=Links()
        p.feed('<a href="/exam-schedule-new">Exams Schedule</a><a href="/notice_new/exam-form/2026">Exam-form Notice</a><table><tr><td>Engineering examination routine notice</td><td><a href="/public/notice/routine.pdf">Download</a></td></tr></table><a href="https://example.com/notice.pdf">External exam notice</a>')
        self.assertEqual([x["url"] for x in extract("PU",base,base,p)],["https://www.puexam.edu.np/public/notice/routine.pdf"])
    def test_nepali_title(self):
        base="https://nec.gov.np/notices"
        p=Links()
        p.feed('<tr><td>इन्जिनियरको दर्ता परीक्षाको लागि आवेदन फाराम सम्बन्धी सूचना</td><td><a href="/notices/123">View</a></td></tr>')
        self.assertEqual(len(extract("NEC",base,base,p)),1)
    def test_current_pu_homepage(self):
        base="https://www.puexam.edu.np/"
        p=Links()
        p.feed('<a href="/exam-schedule-new">Exams Schedule</a><a href="/result-event-new/928">(2083.08.18): BE (Electrical) - VIII Sem (Chance)</a><a href="/exam-event-new/932">(2083.09.03): Revised BE - VI Sem / BArch - VI, IX Sem</a><a href="/exam-event-new/12">Undated exam notice</a><a href="/exam-event-new/9">(2081.02.21): Old BE exam</a><a href="https://example.com/exam-event-new/3">(2083.09.03): External exam</a><a href="/other/4">(2083.09.03): Other exam</a>')
        rows=extract("PU",base,base,p)
        self.assertEqual([x["url"] for x in rows],[base+"result-event-new/928",base+"exam-event-new/932",base+"exam-event-new/9"])
        self.assertTrue(rows[0]["title"].startswith("Result update: "))
        self.assertTrue(rows[1]["title"].startswith("Exam update: "))
        self.assertFalse(rows[0]["stale"])
        self.assertTrue(rows[2]["stale"])
    def test_pu_homepage_upgrades_only_official_event_links(self):
        base="https://www.puexam.edu.np/"
        p=Links()
        p.feed('<a href="http://www.puexam.edu.np/exam-event-new/932">(2083.09.03): Revised BE - VI Sem</a>'
               '<a href="http://example.com/exam-event-new/1">(2083.09.03): External exam</a>'
               '<a href="http://www.puexam.edu.np@malicious.example/exam-event-new/2">(2083.09.03): External exam</a>'
               '<a href="http://www.puexam.edu.np/result-event-new/all">(2083.09.03): All results</a>')
        self.assertEqual([x["url"] for x in extract("PU",base,base,p)], [base+"exam-event-new/932"])
    def test_archive_title_cannot_leak_to_the_next_card(self):
        base="https://www.puexam.edu.np/result-event-new/all"
        p=Links()
        p.feed('<div class="card"><div class="card-header">(2083.06.16): BE (Civil, Computer) - III Sem</div>'
               '<div class="card-body"><a href="http://www.puexam.edu.np/index.php/result-event-new/912">View Details</a></div></div>'
               '<div class="card"><a href="/index.php/result-event-new/999">View Details</a></div>')
        rows=extract("PU",base,base,p)
        self.assertEqual([x["url"] for x in rows], ["https://www.puexam.edu.np/index.php/result-event-new/912"])
    def test_nec_public_records_require_published_dated_local_id(self):
        row = {"_id": "6aed90ac23e6adb5dfcb61f3", "title": "Engineering registration examination notice",
               "status": "PUBLISHED", "isDeleted": False, "createdAt": "2026-11-06T09:30:00.000Z"}
        response = [{"result": {"data": {"notices": [
            row, dict(row, _id="https://example.net/notice"), dict(row, status="DRAFT"),
            dict(row, isDeleted=True), dict(row, createdAt="not-a-date")
        ]}}}]
        result = extract_nec_public(response, "NEC")
        self.assertEqual(len(result), 1)
        self.assertEqual(result[0]["url"], "https://nec.gov.np/notices/6aed90ac23e6adb5dfcb61f3")
        self.assertIn("2026-11-06", result[0]["title"])
    def test_psc_public_records_require_dated_same_category_and_official_pdf(self):
        url = "https://psc.gov.np/site_uploads/files/kathmandu--1058948970.pdf"
        row = {"status": 1, "category_id": 61, "upload_date": "2026-12-15",
               "title": "Recruitment advertisement correction notice", "files": [
                   {"location": url}, {"location": "https://elsewhere.example/site_uploads/files/notice.pdf"},
                   {"location": "https://psc.gov.np/site_uploads/files/../notice.pdf"}
               ]}
        response = {"data": {"category": {"id": 61, "slug": "notice-advertisement"},
                             "children": {"data": [row, dict(row, upload_date="2026-40-12"), dict(row, category_id=62)]}}}
        result = extract_psc_public(response, "PSC")
        self.assertEqual([item["url"] for item in result], [url])
        self.assertIn("2026-12-15", result[0]["title"])
    def test_pufoe_public_records_require_dated_document_on_allowlist(self):
        url = "https://drive.google.com/file/d/1laerherO9ad44Cq83i_LWK01QpgSg7h5/view"
        row = {"id": 8637, "date": "2026-12-21", "document": url + "?usp=sharing",
               "title": "Master Degree Test &#038; Online Application"}
        rows = extract_pufoe_public([row, dict(row, id=None),
                                    dict(row, document="https://drive.google.com.evil.example/file/d/1laerherO9ad44Cq83i_LWK01QpgSg7h5/view"),
                                    dict(row, document=url + "?redirect=evil.example"),
                                    dict(row, date="invalid")], "PU faculty")
        self.assertEqual([item["url"] for item in rows], [url])
        self.assertIn("(2026-12-21): Master Degree Test & Online Application", rows[0]["title"])
if __name__=="__main__": unittest.main()
