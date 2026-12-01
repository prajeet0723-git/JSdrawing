from django.test import TestCase
from django.urls import reverse


class DrawingAppTest(TestCase):

    def test_home_page(self):
        response = self.client.get(reverse('home'))

        self.assertEqual(response.status_code, 200)
        self.assertContains(response, 'JavaScript Drawing Application')