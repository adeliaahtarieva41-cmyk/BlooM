import React, { useContext } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PlantContext } from "../context/PlantContext.jsx";
import PageShell from "../components/PageShell.jsx";
import PlantArt from "../components/PlantArt.jsx";

function PlantDetailsPage() {
  const { plantId } = useParams();
  const { plants, logCare } = useContext(PlantContext);
  const plant = plants.find(p => p.id === plantId);
  const navigate = useNavigate();

  if (!plant) {
    return (
      <PageShell
        title="Растение не найдено"
        intro="Возможно, оно было удалено или ссылка устарела."
      >
        <Link className="btn" to="/my-plants">
          Вернуться к коллекции
        </Link>
      </PageShell>
    );
  }

  const title = plant.nickname || plant.name;
  const wateringText = plant.wateringGuide || plant.watering;
  const soilText = plant.soilGuide || "Уточняется в справочнике";
  const repottingText = plant.repottingGuide || "Уточняется в справочнике";
  const lightText = plant.lightGuide || plant.light;
  const humidityText = plant.humidityGuide || plant.humidity;

  return (
    <PageShell eyebrow="КАРТОЧКА РАСТЕНИЯ" title={title} intro={plant.species}>
      <div className="detail-grid">
        <div className="detail-art">
          {plant.photoUrl ? (
            <img
              src={plant.photoUrl}
              alt={title}
              className="detail-photo"
              style={{ width: "100%", maxHeight: 380, objectFit: "cover", borderRadius: 18 }}
            />
          ) : (
            <PlantArt variant={plant.variant} />
          )}
          <span className="detail-art-caption">Мой зелёный друг</span>
        </div>

        <div className="detail-copy">
          <div className="detail-label">ИНДИВИДУАЛЬНЫЙ УХОД</div>
          <h2>{plant.name}</h2>
          <p className="detail-description">
            Здесь собрана основная информация о твоём растении и рекомендации из базы ухода.
          </p>

          <div className="info-list">
            <div>
              <span>Полив</span>
              <strong>{wateringText}</strong>
            </div>
            <div>
              <span>Грунт</span>
              <strong>{soilText}</strong>
            </div>
            <div>
              <span>Пересадка</span>
              <strong>{repottingText}</strong>
            </div>
            <div>
              <span>Освещение</span>
              <strong>{lightText}</strong>
            </div>
            <div>
              <span>Влажность</span>
              <strong>{humidityText}</strong>
            </div>
            <div>
              <span>Возраст</span>
              <strong>{plant.age}</strong>
            </div>
          </div>

          {plant.notes && (
            <p className="detail-description" style={{ marginTop: 12 }}>
              <strong>Заметка:</strong> {plant.notes}
            </p>
          )}

          <button
            className="btn"
            onClick={() => {
              logCare(plant.id);
              navigate("/journal");
            }}
          >
            Отметить полив <span>✓</span>
          </button>
        </div>
      </div>

      <div className="detail-lower">
        <div>
          <p className="eyebrow">ДНЕВНИК</p>
          <h2>История заботы</h2>
          <p>Отмечай процедуры, чтобы постепенно сформировать историю ухода.</p>
        </div>
        <Link className="text-link" to="/journal">
          Открыть дневник →
        </Link>
      </div>
    </PageShell>
  );
}

export default PlantDetailsPage;
