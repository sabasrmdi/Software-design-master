from django.urls import path
from . import views

app_name = 'auth'
urlpatterns = [
    path('signup/', views.signup, name='sign_up'),
    path('signin/', views.signin, name='sign_in'),
    path('signout/', views.signout, name='sign_out'),
    path('forgotpassword/', views.forgotpassword, name='forgot'),
    path('resetpassword/', views.resetpassword, name='reset'),
]
