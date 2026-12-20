from django.conf import settings
from django.core.mail import send_mail
from rest_framework import generics,permissions,status
from rest_framework.response import Response
from rest_framework.views import APIView
from .serializers import RegisterSerializer,UserSerializer
class RegisterView(generics.CreateAPIView):
 serializer_class=RegisterSerializer
 permission_classes=[permissions.AllowAny]
 def create(self,request,*args,**kwargs):
  s=self.get_serializer(data=request.data);s.is_valid(raise_exception=True);user=s.save()
  try: send_mail("Добро пожаловать в BlooM 🌿",f"Здравствуйте, {user.first_name or user.username}! Ваш аккаунт создан.",settings.DEFAULT_FROM_EMAIL,[user.email])
  except Exception: pass
  return Response(UserSerializer(user).data,status=status.HTTP_201_CREATED)
class MeView(generics.RetrieveUpdateAPIView):
 serializer_class=UserSerializer
 def get_object(self): return self.request.user
class EmailTestView(APIView):
 def post(self,request):
  send_mail("Проверка уведомлений BlooM","Почтовые уведомления работают.",settings.DEFAULT_FROM_EMAIL,[request.user.email])
  return Response({"detail":"Письмо отправлено"})
