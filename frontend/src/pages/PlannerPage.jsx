import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { PlantContext } from "../context/PlantContext.jsx";
import PageShell from "../components/PageShell.jsx";
import PlantArt from "../components/PlantArt.jsx";

function PlannerPage() {
  const { plants } = useContext(PlantContext);
  return <PageShell eyebrow="ПЛАН УХОДА" title="Планировщик" intro="Предстоящие процедуры для твоих растений.">
    <div className="task-list">{plants.map((p,i)=><div className="task-row" key={p.id}><div className="task-date"><strong>{i===1?"Завтра":i===2?"Через 2 дня":"Через 3 дня"}</strong><span>Полив</span></div><div className="task-plant"><span className="mini-plant"><PlantArt variant={p.variant}/></span><div><strong>{p.nickname||p.name}</strong><small>Проверить влажность грунта</small></div></div><Link className="task-open" to={`/plants/${p.id}`}>Открыть →</Link></div>)}</div>
  </PageShell>;
}

export default PlannerPage;
