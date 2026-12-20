import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { PlantContext } from "../context/PlantContext.jsx";
import PageShell from "../components/PageShell.jsx";
import PlantArt from "../components/PlantArt.jsx";

function JournalPage() {
  const { journal, plants } = useContext(PlantContext);
  return <PageShell eyebrow="ИСТОРИЯ УХОДА" title="Дневник" intro="Все выполненные процедуры в одном месте.">
    {journal.length ? <div className="task-list">{journal.map(entry=><div className="task-row" key={entry.id}><div className="task-date"><strong>{entry.date}</strong><span>Уход выполнен</span></div><div className="task-plant"><span className="mini-plant"><PlantArt variant={entry.variant}/></span><div><strong>{entry.name}</strong><small>{entry.action}</small></div></div><span className="done-mark">✓</span></div>)}</div> : <div className="empty-state"><span>📖</span><h3>Дневник пока пуст</h3><p>Когда отметишь уход за растением, запись появится здесь.</p><Link className="btn" to="/planner">Посмотреть задачи</Link></div>}
  </PageShell>;
}

export default JournalPage;
