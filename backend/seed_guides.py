import os
import django

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")
django.setup()

from plants.models import PlantGuide  # noqa: E402

GUIDES = [
    {"name": "Монстера", "watering": "Раз в 7–10 дней", "soil": "Рыхлый субстрат с корой и перлитом", "repotting": "Раз в 2 года"},
    {"name": "Фикус", "watering": "Раз в 5–7 дней", "soil": "Универсальный грунт с дренажом", "repotting": "Раз в 1–2 года"},
    {"name": "Ромашка", "watering": "Раз в 3–4 дня", "soil": "Лёгкий плодородный грунт", "repotting": "По мере разрастания"},
    {"name": "Спатифиллум", "watering": "Раз в 4–6 дней", "soil": "Влагоёмкий рыхлый грунт", "repotting": "Ежегодно весной"},
    {"name": "Замиокулькас", "watering": "Раз в 14–21 день", "soil": "Грунт для суккулентов и кактусов", "repotting": "Раз в 2–3 года"},
    {"name": "Сансевиерия", "watering": "Раз в 10–14 дней", "soil": "Субстрат для кактусов с песком", "repotting": "Раз в 2–3 года"},
    {"name": "Орхидея Фаленопсис", "watering": "Погружением раз в 7–10 дней", "soil": "Кора сосны (субстрат для орхидей)", "repotting": "Раз в 2 года"},
    {"name": "Алоэ вера", "watering": "Раз в 10–14 дней", "soil": "Песчано-суглинистый грунт с дренажом", "repotting": "Раз в 2 года"},
    {"name": "Хлорофитум", "watering": "Раз в 4–6 дней", "soil": "Универсальный лёгкий грунт", "repotting": "Ежегодно"},
    {"name": "Сциндапсус", "watering": "Раз в 6–8 дней", "soil": "Рыхлый грунт с торфом и перлитом", "repotting": "Раз в 1–2 года"},
    {"name": "Калатея", "watering": "Раз в 4–5 дней мягкой водой", "soil": "Слабокислый рыхлый субстрат", "repotting": "Ежегодно"},
    {"name": "Пеперомия", "watering": "Раз в 7–10 дней", "soil": "Лёгкий грунт с перлитом", "repotting": "Раз в 2 года"},
    {"name": "Драцена", "watering": "Раз в 6–9 дней", "soil": "Грунт для пальм и драцен", "repotting": "Раз в 2 года"},
    {"name": "Антуриум", "watering": "Раз в 5–7 дней", "soil": "Воздушный субстрат с корой и мхом", "repotting": "Раз в 1–2 года"},
    {"name": "Бегония", "watering": "Раз в 4–6 дней", "soil": "Рыхлый питательный грунт", "repotting": "Ежегодно"},
    {"name": "Герань (Пеларгония)", "watering": "Раз в 4–6 дней", "soil": "Универсальный грунт с песком", "repotting": "Ежегодно весной"},
    {"name": "Кактус", "watering": "Раз в 14–21 день", "soil": "Минеральный грунт для кактусов", "repotting": "Раз в 2–3 года"},
    {"name": "Суккулент (Эхеверия)", "watering": "Раз в 10–14 дней", "soil": "Грунт для суккулентов с цеолитом", "repotting": "Раз в 2 года"},
    {"name": "Папоротник (Нефролепис)", "watering": "Раз в 3–5 дней", "soil": "Торфяной рыхлый грунт", "repotting": "Ежегодно"},
    {"name": "Традесканция", "watering": "Раз в 4–6 дней", "soil": "Лёгкий универсальный грунт", "repotting": "Ежегодно"},
    {"name": "Гибискус", "watering": "Раз в 3–5 дней", "soil": "Питательный грунт с дренажом", "repotting": "Ежегодно весной"},
    {"name": "Лаванда", "watering": "Раз в 6–8 дней", "soil": "Щелочной/нейтральный дренированный грунт", "repotting": "Раз в 1–2 года"},
]

created_or_updated = 0
for item in GUIDES:
    defaults = {k: v for k, v in item.items() if k != "name"}
    # Подставьте актуальные поля вашей модели PlantGuide, если они называются иначе
    model_fields = {f.name for f in PlantGuide._meta.fields}
    safe_defaults = {k: v for k, v in defaults.items() if k in model_fields}
    obj, _ = PlantGuide.objects.update_or_create(
        name=item["name"],
        defaults=safe_defaults,
    )
    created_or_updated += 1

print(f"Обработано записей: {created_or_updated}. Всего в справочнике: {PlantGuide.objects.count()}")
