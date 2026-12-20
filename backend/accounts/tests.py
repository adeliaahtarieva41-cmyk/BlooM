from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
class AuthTests(APITestCase):
 def test_register(self):
  r=self.client.post("/api/auth/register/",{"username":"green","email":"g@example.com","password":"StrongPass123!"},format="json")
  self.assertEqual(r.status_code,201)
  self.assertTrue(get_user_model().objects.filter(email="g@example.com").exists())
