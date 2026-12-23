import json
import re
import unittest
from pathlib import Path
from scripts.collect_notices import Links, extract

class Validation(unittest.TestCase):
    def test_notice_labels_and_domain(self):
        base = "https://nec.gov.np/notices"
        p = Links()
        p.feed('<a href="/notice/123" aria-label="Engineering registration examination notice">Download</a><a href="https://evil.example/notice">Engineering examination notice</a><a href="/notices">All notices</a>')
        rows = extract("NEC", base, base, p)
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["url"], "https://nec.gov.np/notice/123")
    def test_exam_date(self):
        base = "https://www.puexam.edu.np/"
        p = Links()
        p.feed('<a href="/exam-event-new/123">Engineering exam 2083-09-01</a><a href="/exam-event-new/124">Engineering exam</a>')
        self.assertEqual(len(extract("PU", base, base, p)), 1)
    def test_catalog(self):
        catalog = json.loads(Path("library-catalog.json").read_text())
        data = Path("study-data.js").read_text()
        ids = set(re.findall(r'"id"\s*:\s*"([^"]+)"', data))
        self.assertEqual(len({u["id"] for u in catalog["universities"]}), len(catalog["universities"]))
        for u in catalog["universities"]:
            for p in u["programmes"]:
                self.assertEqual([s["number"] for s in p["semesters"]], list(range(1,9)))
                for sem in p["semesters"]:
                    for subject in sem["subjects"]:
                        if subject.get("note"):
                            self.assertIn(subject["note"], ids)
                            self.assertTrue(subject["source"].startswith("https://") or (subject.get("availability") == "supplementary" and subject["source"] == "curriculum.html"))
                        else:
                            self.assertEqual(subject["availability"], "curriculum-only")
                            self.assertTrue(subject["source"] == "curriculum.html" or subject["source"].startswith("https://"))
                            self.assertTrue(subject["id"])
        computer = catalog["universities"][0]["programmes"][0]
        subjects = [x for sem in computer["semesters"] for x in sem["subjects"]]
        self.assertEqual(len(subjects), 50)
        self.assertEqual(sum(bool(x.get("note")) for x in subjects), 8)
        self.assertEqual(len({x.get("id", x.get("note")) for x in subjects}), 50)
        self.assertIn('library.html', Path("index.html").read_text())

if __name__ == "__main__":
    unittest.main()
