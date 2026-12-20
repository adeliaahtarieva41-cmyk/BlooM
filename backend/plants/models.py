from django.conf import settings
from django.db import models


class PlantGuide(models.Model):
    name = models.CharField(max_length=120, unique=True)
    species = models.CharField(max_length=120, blank=True)
    watering_interval_days = models.PositiveSmallIntegerField(default=7)
    watering_guide = models.CharField(max_length=255, blank=True)
    soil_guide = models.CharField(max_length=255, blank=True)
    repotting_guide = models.CharField(max_length=255, blank=True)
    light_guide = models.CharField(max_length=255, blank=True)
    humidity_guide = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return self.name


class Plant(models.Model):
    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="plants",
    )
    guide = models.ForeignKey(
        PlantGuide,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="plants",
    )
    name = models.CharField(max_length=120)
    species = models.CharField(max_length=120, blank=True)
    nickname = models.CharField(max_length=120, blank=True)
    photo = models.ImageField(upload_to="plants/%Y/%m/", blank=True, null=True)
    age_years = models.DecimalField(max_digits=4, decimal_places=1, null=True, blank=True)
    watering_interval_days = models.PositiveSmallIntegerField(default=7)
    watering_guide = models.CharField(max_length=255, blank=True)
    soil_guide = models.CharField(max_length=255, blank=True)
    repotting_guide = models.CharField(max_length=255, blank=True)
    light_guide = models.CharField(max_length=255, blank=True)
    humidity_guide = models.CharField(max_length=255, blank=True)
    last_watered_at = models.DateField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nickname or self.name
