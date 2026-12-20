import React from "react";
import Header from "./Header.jsx";

function PageShell({ eyebrow, title, intro, children }) {
  return <main className="inner-page"><Header/><div className="wrap page-content">{eyebrow&&<p className="eyebrow">{eyebrow}</p>}<h1 className="page-title">{title}</h1>{intro&&<p className="page-intro">{intro}</p>}{children}</div></main>;
}

export default PageShell;
