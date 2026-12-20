import React, { useCallback, useEffect, useMemo, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { PlantContext } from "./context/PlantContext.jsx";
import { apiRequest, clearTokens, getAccessToken } from "./services/api.js";
import HomePage from "./pages/HomePage.jsx";
import MyPlantsPage from "./pages/MyPlantsPage.jsx";
import PlantDetailsPage from "./pages/PlantDetailsPage.jsx";
import PlannerPage from "./pages/PlannerPage.jsx";
import JournalPage from "./pages/JournalPage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/home.css";
import "./styles/plants.css";
import "./styles/details.css";
import "./styles/planner-journal.css";
import "./styles/responsive.css";
import "./styles/auth.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
const BACKEND_ORIGIN = API_URL.replace(/\/api\/?$/, "");

function resolveMediaUrl(photo) {
  if (!photo) return "";
  if (photo.startsWith("http://") || photo.startsWith("https://")) {
    return photo;
  }
  const normalizedPath = photo.startsWith("/") ? photo : `/${photo}`;
  return `${BACKEND_ORIGIN}${normalizedPath}`;
}

function formatAge(ageYears) {
  if (ageYears === null || ageYears === undefined || ageYears === "") {
    return "Не указан";
  }
  const num = Number(ageYears);
  if (Number.isNaN(num)) {
    return String(ageYears);
  }
  if (num < 1) {
    const months = Math.max(1, Math.round(num * 12));
    return `${months} мес.`;
  }
  const formatted = Number.isInteger(num) ? String(num) : String(num).replace(".", ",");
  return `${formatted} лет`;
}

function normalizePlant(item, index = 0) {
  const interval = item.watering_interval_days || 7;
  const wateringGuide = item.watering_guide || "";
  const soilGuide = item.soil_guide || "";
  const repottingGuide = item.repotting_guide || "";
  const lightGuide = item.light_guide || item.light || "Рассеянное";
  const humidityGuide = item.humidity_guide || item.humidity || "Умеренная";

  return {
    id: String(item.id),
    name: item.name,
    species: item.species || "Комнатное растение",
    nickname: item.nickname || item.name,
    ageYears: item.age_years ?? null,
    age: formatAge(item.age_years ?? item.age),
    photoUrl: resolveMediaUrl(item.photo || item.photoUrl || ""),
    watering: `Каждые ${interval} дн.`,
    wateringGuide,
    soilGuide,
    repottingGuide,
    lightGuide,
    humidityGuide,
    interval,
    light: lightGuide,
    humidity: humidityGuide,
    variant: index % 3,
    lastWatered: item.last_watered_at || "Пока не поливали",
    notes: item.notes || "",
    guideMatched: Boolean(item.guide_matched),
  };
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => Boolean(getAccessToken()));
  const [plants, setPlants] = useState([]);
  const [loadingPlants, setLoadingPlants] = useState(false);
  const [journal, setJournal] = useState([]);

  const fetchUserPlants = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setIsAuthenticated(false);
      setPlants([]);
      return;
    }

    setIsAuthenticated(true);
    setLoadingPlants(true);
    try {
      const data = await apiRequest("/plants/");
      const list = Array.isArray(data) ? data : data.results || [];
      setPlants(list.map((item, idx) => normalizePlant(item, idx)));
    } catch (err) {
      console.error("Ошибка загрузки растений:", err);
      if (err?.message?.includes("401") || err?.message?.toLowerCase().includes("token")) {
        clearTokens();
        setIsAuthenticated(false);
      }
      setPlants([]);
    } finally {
      setLoadingPlants(false);
    }
  }, []);

  useEffect(() => {
    fetchUserPlants();
  }, [fetchUserPlants]);

  const logout = useCallback(() => {
    clearTokens();
    setIsAuthenticated(false);
    setPlants([]);
    setJournal([]);
  }, []);

  const addPlant = useCallback(
    async (payload = {}) => {
      if (!getAccessToken()) return null;

      const formData = new FormData();
      formData.append("name", (payload.name || "Новый цветочек").trim());

      if (payload.species) {
        formData.append("species", payload.species.trim());
      }
      if (payload.nickname) {
        formData.append("nickname", payload.nickname.trim());
      }
      if (payload.ageYears !== undefined && payload.ageYears !== null && payload.ageYears !== "") {
        formData.append("age_years", String(payload.ageYears));
      }
      if (payload.notes) {
        formData.append("notes", payload.notes.trim());
      }
      if (payload.photoFile) {
        formData.append("photo", payload.photoFile);
      }

      const created = await apiRequest("/plants/", {
        method: "POST",
        body: formData,
      });

      const normalized = normalizePlant(created, plants.length);
      setPlants(prev => [normalized, ...prev]);
      return normalized;
    },
    [plants.length]
  );

  const logCare = useCallback(
    plantId => {
      if (!isAuthenticated) return;
      const plant = plants.find(p => p.id === plantId);
      if (!plant) return;
      setJournal(prev => [
        {
          id: String(Date.now()),
          name: plant.nickname || plant.name,
          action: "Полив",
          date: new Date().toLocaleDateString("ru-RU"),
          variant: plant.variant,
        },
        ...prev,
      ]);
    },
    [isAuthenticated, plants]
  );

  const context = useMemo(
    () => ({
      isAuthenticated,
      plants,
      loadingPlants,
      fetchUserPlants,
      logout,
      addPlant,
      journal,
      logCare,
    }),
    [isAuthenticated, plants, loadingPlants, fetchUserPlants, logout, addPlant, journal, logCare]
  );

  return (
    <BrowserRouter>
      <PlantContext.Provider value={context}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/my-plants" element={<MyPlantsPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/plants/:plantId" element={<PlantDetailsPage />} />
          <Route path="/planner" element={<PlannerPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <footer className="footer">BlooM <span>·</span> забота о каждом лепестке</footer>
      </PlantContext.Provider>
    </BrowserRouter>
  );
}

export default App;
