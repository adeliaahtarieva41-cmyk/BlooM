from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView,TokenRefreshView
from .views import RegisterView,MeView,EmailTestView
urlpatterns=[path("register/",RegisterView.as_view()),path("token/",TokenObtainPairView.as_view()),path("token/refresh/",TokenRefreshView.as_view()),path("me/",MeView.as_view()),path("email-test/",EmailTestView.as_view())]
