import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { PlantContext } from "../context/PlantContext.jsx";
import Header from "../components/Header.jsx";
import FlowerHero from "../components/FlowerHero.jsx";
import PlantCard from "../components/PlantCard.jsx";

function HomePage() {
  const { isAuthenticated, plants, loadingPlants } = useContext(PlantContext);

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <Header />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">ТВОЯ МАЛЕНЬКАЯ ЗЕЛЁНАЯ ВСЕЛЕННАЯ</p>
              <h1>Каждый лепесток под надёжным крылом</h1>
              <p className="lead">Помогаем вашим комнатным растениям расти здоровыми и красивыми — день за днём.</p>
              <Link className="btn" to={isAuthenticated ? "/my-plants" : "/auth"}>
                {isAuthenticated ? "Моя коллекция" : "Войти в аккаунт"} <span>→</span>
              </Link>
            </div>
            <div className="hero-art">
              <div className="flower-glow" />
              <FlowerHero />
              <div className="plant-shelf" />
            </div>
          </div>
        </div>
      </section>

      <section className="collection-section" id="plants">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">РАСТЕНИЯ, КОТОРЫЕ ТЫ ЛЮБИШЬ</p>
              <h2 className="section-title">Твои зелёные друзья</h2>
            </div>
            {isAuthenticated && (
              <Link className="text-link" to="/my-plants">
                Вся коллекция <span>→</span>
              </Link>
            )}
          </div>

          {!isAuthenticated ? (
            <div className="empty-state">
              <span>🔒</span>
              <h3>Войдите, чтобы увидеть свои растения</h3>
              <p>После авторизации здесь появятся только те растения, которые вы добавили в свой аккаунт.</p>
              <Link className="btn" to="/auth">Войти или зарегистрироваться</Link>
            </div>
          ) : loadingPlants ? (
            <div className="empty-state">
              <span>⏳</span>
              <h3>Загружаем вашу коллекцию...</h3>
            </div>
          ) : plants.length ? (
            <div className="cards">
              {plants.slice(0, 3).map(plant => (
                <PlantCard key={plant.id} plant={plant} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span>🌱</span>
              <h3>Коллекция пока пуста</h3>
              <p>Добавь своё первое растение, чтобы начать заботиться о нём.</p>
              <Link className="btn" to="/my-plants">Добавить растение</Link>
            </div>
          )}
        </div>
      </section>

      <section className="home-tip">
        <div className="wrap tip-inner">
          <span className="tip-icon">✿</span>
          <div>
            <p className="eyebrow">МАЛЕНЬКИЙ СОВЕТ</p>
            <h2>Забота растёт из простых привычек</h2>
            <p>Отмечай полив и уход — BlooM поможет держать всё в одном месте.</p>
          </div>
          <Link className="btn btn-light" to="/planner">К планировщику</Link>
        </div>
      </section>
    </>
  );
}

export default HomePage;
