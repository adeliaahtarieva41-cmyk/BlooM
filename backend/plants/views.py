from django.db.models import Q
from rest_framework import permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Plant, PlantGuide
from .serializers import PlantGuideSerializer, PlantSerializer

DEFAULT_CARE = {
    "watering_interval_days": 7,
    "watering_guide": "Поливайте после подсыхания верхнего слоя грунта на 2–3 см.",
    "soil_guide": "Рыхлый универсальный грунт с добавлением перлита и дренажа.",
    "repotting_guide": "Пересаживайте раз в 1–2 года весной или при тесных корнях.",
    "light_guide": "Яркий рассеянный свет без прямого полуденного солнца.",
    "humidity_guide": "Умеренная (45–60%).",
}


def find_plant_guide(name: str):
    cleaned = (name or "").strip()
    if not cleaned:
        return None
    exact = PlantGuide.objects.filter(Q(name__iexact=cleaned) | Q(species__iexact=cleaned)).first()
    if exact:
        return exact
    return PlantGuide.objects.filter(Q(name__icontains=cleaned) | Q(species__icontains=cleaned)).first()


class PlantViewSet(viewsets.ModelViewSet):
    serializer_class = PlantSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Plant.objects.filter(owner=self.request.user).select_related("guide").order_by("-created_at")

    def perform_create(self, serializer):
        name = serializer.validated_data.get("name", "")
        guide = find_plant_guide(name)
        defaults = {
            "guide": guide,
            "species": serializer.validated_data.get("species") or (guide.species if guide else ""),
            "watering_interval_days": (
                serializer.validated_data.get("watering_interval_days")
                if "watering_interval_days" in serializer.validated_data
                else (guide.watering_interval_days if guide else DEFAULT_CARE["watering_interval_days"])
            ),
            "watering_guide": serializer.validated_data.get("watering_guide") or (guide.watering_guide if guide else DEFAULT_CARE["watering_guide"]),
            "soil_guide": serializer.validated_data.get("soil_guide") or (guide.soil_guide if guide else DEFAULT_CARE["soil_guide"]),
            "repotting_guide": serializer.validated_data.get("repotting_guide") or (guide.repotting_guide if guide else DEFAULT_CARE["repotting_guide"]),
            "light_guide": serializer.validated_data.get("light_guide") or (guide.light_guide if guide else DEFAULT_CARE["light_guide"]),
            "humidity_guide": serializer.validated_data.get("humidity_guide") or (guide.humidity_guide if guide else DEFAULT_CARE["humidity_guide"]),
        }
        instance = serializer.save(owner=self.request.user, **defaults)
        instance.guide_matched = bool(guide)

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        data = serializer.data
        data["guide_matched"] = bool(serializer.instance.guide_id)
        headers = self.get_success_headers(data)
        return Response(data, status=status.HTTP_201_CREATED, headers=headers)

    @action(detail=False, methods=["get"], url_path="lookup")
    def lookup(self, request):
        query = request.query_params.get("name", "")
        guide = find_plant_guide(query)
        if not guide:
            return Response({"matched": False, "guide": None, "defaults": DEFAULT_CARE})
        return Response({"matched": True, "guide": PlantGuideSerializer(guide).data})
