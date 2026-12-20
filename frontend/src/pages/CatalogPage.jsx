import React, { useContext } from "react";
import { PlantContext } from "../context/PlantContext.jsx";
import PageShell from "../components/PageShell.jsx";
import PlantCard from "../components/PlantCard.jsx";

function CatalogPage() {
  const { plants } = useContext(PlantContext);
  return <PageShell eyebrow="ЗНАКОМСТВО С РАСТЕНИЯМИ" title="Каталог" intro="Растения из твоей коллекции. В дальнейшем здесь появится поиск и фильтрация.">
    <div className="cards">{plants.map(p=><PlantCard key={p.id} plant={p}/>)}</div>
  </PageShell>;
}

export default CatalogPage;
