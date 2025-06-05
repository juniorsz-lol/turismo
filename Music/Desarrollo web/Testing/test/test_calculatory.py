import unittest

from src.calculator import suma, resta

class CalculatorTest(unittest.TestCase):
   
    def test_sum(self):
        self.assertEqual(suma(4, 3), 7)

    def test_resta(self):
        self.assertEqual(resta(4, 3), 1)