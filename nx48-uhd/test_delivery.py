"""Offline regression checks. No uploads or external services."""
import io
import unittest
import numpy as np
from PIL import Image
import encode

class TransparencyTest(unittest.TestCase):
    def setUp(self):
        self.src=np.zeros((270,480,4),np.uint8)
        self.src[10:30,20:40]=[19,19,19,19]

    def test_faint_trail(self):
        encode.verify_sample(self.src,self.src.copy(),45)

    def test_straight_rgb_rejected(self):
        wrong=self.src.copy()
        wrong[10:20,20:30,:3]=255
        with self.assertRaisesRegex(ValueError,'local color drift'):
            encode.verify_sample(self.src,wrong,45)

    def test_missing_transparency(self):
        wrong=self.src.copy()
        wrong[:,:,3]=255
        with self.assertRaisesRegex(ValueError,'alpha change'):
            encode.verify_sample(self.src,wrong,45)

    def test_vertical(self):
        vertical=self.src.transpose(1,0,2)
        encode.verify_sample(vertical,vertical,12)

    def test_png_to_premultiplied(self):
        f=io.BytesIO()
        Image.new('RGBA',(encode.W,encode.H),(255,255,255,19)).save(f,format='PNG')
        result=encode.source_sample(f)
        self.assertTrue(np.all(result==19))

    def test_checkpoint_coverage(self):
        for n in [150,180,300,450,600,900]:
            a=encode.times(n)
            self.assertEqual((len(a),a[0],a[-1]),(33,0,n-1))

if __name__=='__main__':unittest.main()
