import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class CurriculumTest(unittest.TestCase):
    def test_catalog(self):
        data = json.loads((ROOT / 'library-catalog.json').read_text())
        programmes = data['universities'][0]['programmes']
        ids = set()
        for p, expected in zip(programmes, [50, 51]):
            self.assertEqual([s['number'] for s in p['semesters']], list(range(1,9)))
            subjects = [x for s in p['semesters'] for x in s['subjects']]
            self.assertEqual(len(subjects), expected)
            for x in subjects:
                self.assertNotIn(x['id'], ids)
                ids.add(x['id'])
                self.assertTrue(x['source'].startswith('https://'))
                self.assertTrue(x['code'])
                self.assertEqual(bool(x.get('note')), x['coverage']=='revision-note')
        self.assertEqual(len(ids), 101)
    def test_reader_guard(self):
        js = (ROOT / 'library.js').read_text()
        self.assertIn('if(!s.note)', js)
        self.assertIn('s.note&&progress[s.note]', js)

if __name__ == '__main__':
    unittest.main()
