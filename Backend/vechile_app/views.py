from django.shortcuts import render
from rest_framework import generics
from .models import Vechile, Vechile
from .serializers import VechileSerializer

# Create your views here.
class VechileListCreateView(generics.ListCreateAPIView):
    queryset = Vechile.objects.all()
    serializer_class = VechileSerializer

class VechileDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Vechile.objects.all()
    serializer_class = VechileSerializer