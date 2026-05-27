from django.urls import path
from . import views

app_name = 'home'
urlpatterns = [
    path('', views.home, name='home'),
    path('profile/', views.profile, name='profile'),
    path('search/', views.search, name='search'),
    path('company_details/<str:title>', views.employer_details, name='company'),
    path('company_ads/<str:title>', views.employer_ad, name='company_ad'),
    path('ad_create/', views.ad_create, name='create_ad'),
    path('ad_details/<int:pk>', views.ad_details, name='detail_ad'),
    path('ad_delete/<int:pk>', views.ad_delete, name='delete_ad'),
]
