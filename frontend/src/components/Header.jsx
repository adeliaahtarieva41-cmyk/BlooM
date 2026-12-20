import React from "react";
import { Link, NavLink } from "react-router-dom";

function Header() {
  return <header className="header wrap">
    <Link className="brand" to="/"><span className="brand-flower">✿</span><span>BlooM</span></Link>
    <nav className="nav" aria-label="Главная навигация">
      <NavLink to="/my-plants">Мои цветочки</NavLink>
      <NavLink to="/planner">Уход</NavLink>
      <NavLink to="/journal">Дневник</NavLink><NavLink to="/profile">Профиль</NavLink>
    </nav>
  </header>;
}

export default Header;