import json,unittest,datetime,pathlib
class Tests(unittest.TestCase):
 def test_samples_are_labelled(self):
  for x in json.loads(pathlib.Path('sample_bounties.json').read_text()): self.assertTrue(x['sample']);datetime.date.fromisoformat(x['deadline']);self.assertTrue(x['proof'])
if __name__=='__main__':unittest.main()
