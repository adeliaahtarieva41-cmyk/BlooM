import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { PlantContext } from "../context/PlantContext.jsx";
import { apiRequest, setTokens } from "../services/api.js";

export default function AuthPage() {
  const { fetchUserPlants } = useContext(PlantContext);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    first_name: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      if (mode === "register") {
        await apiRequest("/auth/register/", {
          method: "POST",
          body: JSON.stringify(form),
        });
      }
      const tokens = await apiRequest("/auth/token/", {
        method: "POST",
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      setTokens(tokens);
      await fetchUserPlants();
      navigate("/my-plants");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link to="/" className="auth-brand">✿ BlooM</Link>
        <p className="eyebrow">ТВОЯ ЗЕЛЁНАЯ ВСЕЛЕННАЯ</p>
        <h1>{mode === "login" ? "С возвращением!" : "Создать аккаунт"}</h1>
        <form onSubmit={submit}>
          {mode === "register" && (
            <>
              <label>
                Имя
                <input name="first_name" value={form.first_name} onChange={change} />
              </label>
              <label>
                Логин
                <input name="username" required value={form.username} onChange={change} />
              </label>
            </>
          )}
          <label>
            Почта
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={change}
              placeholder="name@mail.ru"
            />
          </label>
          <label>
            Пароль
            <input
              type="password"
              name="password"
              minLength="8"
              required
              value={form.password}
              onChange={change}
            />
          </label>
          {error && <p className="auth-error">{error}</p>}
          <button className="btn auth-submit" disabled={busy}>
            {busy ? "Подождите…" : mode === "login" ? "Войти" : "Зарегистрироваться"}
          </button>
        </form>
        <button
          type="button"
          className="auth-switch"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
        >
          {mode === "login" ? "Нет аккаунта? Зарегистрироваться" : "Уже есть аккаунт? Войти"}
        </button>
        <Link className="auth-back" to="/">← На главную</Link>
      </section>
    </main>
  );
}

