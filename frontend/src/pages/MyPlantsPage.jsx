import React, { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlantContext } from "../context/PlantContext.jsx";
import { apiRequest } from "../services/api.js";
import PageShell from "../components/PageShell.jsx";
import PlantCard from "../components/PlantCard.jsx";

function MyPlantsPage() {
  const { isAuthenticated, plants, loadingPlants, addPlant } = useContext(PlantContext);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [nickname, setNickname] = useState("");
  const [ageYears, setAgeYears] = useState("");
  const [notes, setNotes] = useState("");
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const [lookupState, setLookupState] = useState({
    loading: false,
    matched: false,
    guide: null,
    defaults: null,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!photoFile) {
      setPhotoPreview("");
      return undefined;
    }
    const objectUrl = URL.createObjectURL(photoFile);
    setPhotoPreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [photoFile]);

  useEffect(() => {
    if (!isModalOpen) return undefined;
    const trimmed = name.trim();
    if (!trimmed) {
      setLookupState({ loading: false, matched: false, guide: null, defaults: null });
      return undefined;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setLookupState(prev => ({ ...prev, loading: true }));
      try {
        const res = await apiRequest(`/plants/lookup/?name=${encodeURIComponent(trimmed)}`);
        if (cancelled) return;
        setLookupState({
          loading: false,
          matched: Boolean(res?.matched),
          guide: res?.guide || null,
          defaults: res?.defaults || null,
        });
      } catch {
        if (!cancelled) {
          setLookupState({ loading: false, matched: false, guide: null, defaults: null });
        }
      }
    }, 350);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [name, isModalOpen]);

  const resetForm = () => {
    setName("");
    setNickname("");
    setAgeYears("");
    setNotes("");
    setPhotoFile(null);
    setPhotoPreview("");
    setError("");
    setLookupState({ loading: false, matched: false, guide: null, defaults: null });
  };

  const openModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (submitting) return;
    setIsModalOpen(false);
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Укажите название или вид растения.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await addPlant({
        name: name.trim(),
        nickname: nickname.trim(),
        ageYears: ageYears === "" ? "" : ageYears,
        photoFile,
        notes: notes.trim(),
      });
      setIsModalOpen(false);
      resetForm();
    } catch (err) {
      setError(err?.message || "Не удалось добавить растение.");
    } finally {
      setSubmitting(false);
    }
  };

  const carePreview = lookupState.guide || lookupState.defaults;

  return (
    <PageShell
      eyebrow="ТВОЯ КОЛЛЕКЦИЯ"
      title="Мои цветочки"
      intro="Все растения, за которыми ты заботливо ухаживаешь."
    >
      {!isAuthenticated ? (
        <div className="empty-state">
          <span>🔒</span>
          <h3>Нужна авторизация</h3>
          <p>Войдите в аккаунт, чтобы просматривать и добавлять свои растения.</p>
          <Link className="btn" to="/auth">
            Войти
          </Link>
        </div>
      ) : loadingPlants ? (
        <div className="empty-state">
          <span>⏳</span>
          <h3>Загружаем коллекцию...</h3>
        </div>
      ) : (
        <div className="cards">
          {plants.map(p => (
            <PlantCard key={p.id} plant={p} />
          ))}
          <button className="add-card" type="button" onClick={openModal}>
            <span>＋</span>
            <strong>Добавить цветочек</strong>
            <small>В коллекцию BlooM</small>
          </button>
        </div>
      )}

      {isModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-plant-title"
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(18, 28, 22, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            zIndex: 1000,
          }}
        >
          <div
            className="modal-card"
            onClick={e => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 520,
              maxHeight: "90vh",
              overflowY: "auto",
              background: "#fffdf9",
              borderRadius: 20,
              padding: 24,
              boxShadow: "0 20px 50px rgba(0,0,0,0.22)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <h2 id="add-plant-title" style={{ margin: 0 }}>
                Добавить цветочек
              </h2>
              <button type="button" onClick={closeModal} aria-label="Закрыть">
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14, marginTop: 16 }}>
              <label style={{ display: "grid", gap: 6 }}>
                <span>Название / вид цветка *</span>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Например: Монстера, Фикус, Ромашка"
                  required
                />
              </label>

              {name.trim() && (
                <div
                  style={{
                    padding: 12,
                    borderRadius: 12,
                    background: lookupState.matched ? "#eef7f0" : "#f6f4ee",
                    fontSize: 14,
                  }}
                >
                  {lookupState.loading ? (
                    <div>Ищем подсказку по уходу в базе...</div>
                  ) : lookupState.matched && carePreview ? (
                    <div style={{ display: "grid", gap: 4 }}>
                      <strong>Найдено в базе: {carePreview.name}</strong>
                      <div>Полив: {carePreview.watering_guide || `каждые ${carePreview.watering_interval_days} дн.`}</div>
                      {carePreview.soil_guide && <div>Грунт: {carePreview.soil_guide}</div>}
                      {carePreview.repotting_guide && <div>Пересадка: {carePreview.repotting_guide}</div>}
                    </div>
                  ) : (
                    <div style={{ display: "grid", gap: 4 }}>
                      <strong>Точного совпадения в базе нет</strong>
                      <span>При сохранении подставятся базовые рекомендации по уходу.</span>
                    </div>
                  )}
                </div>
              )}

              <label style={{ display: "grid", gap: 6 }}>
                <span>Сколько лет цветку</span>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="100"
                  value={ageYears}
                  onChange={e => setAgeYears(e.target.value)}
                  placeholder="Например: 1.5 или 0.5"
                />
              </label>

              <label style={{ display: "grid", gap: 6 }}>
                <span>Фотография</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={e => setPhotoFile(e.target.files?.[0] || null)}
                />
              </label>

              {photoPreview && (
                <img
                  src={photoPreview}
                  alt="Предпросмотр"
                  style={{ width: "100%", maxHeight: 200, objectFit: "cover", borderRadius: 12 }}
                />
              )}

              <label style={{ display: "grid", gap: 6 }}>
                <span>Имя / прозвище (необязательно)</span>
                <input
                  type="text"
                  value={nickname}
                  onChange={e => setNickname(e.target.value)}
                  placeholder="Например: Моня"
                />
              </label>

              <label style={{ display: "grid", gap: 6 }}>
                <span>Заметка (необязательно)</span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Где стоит, особенности полива..."
                />
              </label>

              {error && (
                <div style={{ color: "#b42318", fontSize: 14 }} role="alert">
                  {error}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 4 }}>
                <button type="button" className="btn btn-light" onClick={closeModal} disabled={submitting}>
                  Отмена
                </button>
                <button type="submit" className="btn" disabled={submitting}>
                  {submitting ? "Сохраняем..." : "Сохранить"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </PageShell>
  );
}

export default MyPlantsPage;
