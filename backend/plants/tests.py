from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from .models import Plant
class PlantTests(APITestCase):
 def test_user_owns_plant(self):
  u=get_user_model().objects.create_user(username="a",email="a@b.com",password="StrongPass123!")
  self.client.force_authenticate(u)
  r=self.client.post("/api/plants/",{"name":"Monstera"},format="json")
  self.assertEqual(r.status_code,201);self.assertEqual(Plant.objects.filter(owner=u).count(),1)
