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
if __name__=="__main__": unittest.main()
