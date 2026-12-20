import unittest
from collect_notices import Links, extract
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
if __name__=="__main__": unittest.main()
