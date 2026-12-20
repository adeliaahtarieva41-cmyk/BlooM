import React from "react";
import { Link } from "react-router-dom";
import PlantArt from "./PlantArt.jsx";

function PlantCard({ plant }) {
  const title = plant.nickname || plant.name;

  return (
    <Link className="plant-card" to={`/plants/${plant.id}`}>
      <div className="plant-card-top">
        <span className="plant-tag">Моё растение</span>
        <span className="card-arrow">↗</span>
      </div>
      <div className="plant-illustration">
        {plant.photoUrl ? (
          <img
            src={plant.photoUrl}
            alt={title}
            className="plant-photo"
            style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 14 }}
          />
        ) : (
          <PlantArt variant={plant.variant} />
        )}
      </div>
      <h3>{title}</h3>
      <p>{plant.name}</p>
      <div className="card-care">
        <span>♡</span> Полив: {plant.watering}
      </div>
    </Link>
  );
}

export default PlantCard;
