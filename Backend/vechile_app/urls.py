from django.contrib import admin
from django.urls import path
from .views import VechileListCreateView,VechileDetailView

urlpatterns = [
    path('vechiles/', VechileListCreateView.as_view(), name='vechile-list'),
    path('vechiles/<int:pk>/', VechileDetailView.as_view(), name='vechile-detail'),
]

