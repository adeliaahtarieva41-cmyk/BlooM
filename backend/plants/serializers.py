from rest_framework import serializers
from .models import Plant, PlantGuide


class PlantGuideSerializer(serializers.ModelSerializer):
    class Meta:
        model = PlantGuide
        fields = (
            "id",
            "name",
            "species",
            "watering_interval_days",
            "watering_guide",
            "soil_guide",
            "repotting_guide",
            "light_guide",
            "humidity_guide",
        )


class PlantSerializer(serializers.ModelSerializer):
    guide_matched = serializers.BooleanField(read_only=True)

    class Meta:
        model = Plant
        fields = (
            "id",
            "guide",
            "guide_matched",
            "name",
            "species",
            "nickname",
            "photo",
            "age_years",
            "watering_interval_days",
            "watering_guide",
            "soil_guide",
            "repotting_guide",
            "light_guide",
            "humidity_guide",
            "last_watered_at",
            "notes",
            "created_at",
        )
        read_only_fields = ("id", "guide", "guide_matched", "created_at")
