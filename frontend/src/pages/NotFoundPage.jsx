import React from "react";
import { Link } from "react-router-dom";
import PageShell from "../components/PageShell.jsx";

function NotFoundPage() {
  return <PageShell title="Ой, такой страницы нет" intro="Кажется, мы заблудились в саду."><Link className="btn" to="/">На главную</Link></PageShell>;
}

export default NotFoundPage;
