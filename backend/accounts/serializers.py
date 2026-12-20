from django.contrib.auth import get_user_model
from rest_framework import serializers
User=get_user_model()
class RegisterSerializer(serializers.ModelSerializer):
 password=serializers.CharField(write_only=True,min_length=8)
 class Meta:
  model=User
  fields=("id","username","email","password","first_name")
 def create(self,data): return User.objects.create_user(**data)
class UserSerializer(serializers.ModelSerializer):
 class Meta:
  model=User
  fields=("id","username","email","first_name")
  read_only_fields=("id","email")
