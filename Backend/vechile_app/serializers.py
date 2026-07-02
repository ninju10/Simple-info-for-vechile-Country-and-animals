from rest_framework import serializers
from .models import Vechile

class VechileSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vechile
        fields = '__all__'