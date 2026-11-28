from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='home'),

    path('profile/', views.profile_view, name='profile'),
    path('profile/display/', views.profile_display, name='profile_display'),

    path('watches/', views.watch_list, name='watch_list'),
    path('watches/add/', views.watch_create, name='watch_create'),
    path('watches/edit/<int:pk>/', views.watch_update, name='watch_update'),
    path('watches/delete/<int:pk>/', views.watch_delete, name='watch_delete'),
]
