"use client";

import { useState } from "react";
import { architectures } from "@/data/engineering-lab";
import SectionHeading from "@/components/section-heading";

function Topology({ architecture, t }) {
  return (
    <figure className="engineering-topology">
      <figcaption className="file-label">{t.topology} / {architecture.name}</figcaption>
      <div className="engineering-node engineering-client">{t.client}</div>
      <div className="engineering-branches">
        {architecture.nodes.map((node) => (
          <div key={node} className="engineering-branch">
            <span aria-hidden="true">↓</span>
            <div className="engineering-node">{t.nodes[node]}</div>
            <span aria-hidden="true">↓</span>
            {architecture.databasePerNode && <div className="engineering-node engineering-store">{t.database} / {t.nodes[node]}</div>}
          </div>
        ))}
      </div>
      {!architecture.databasePerNode && <div className="engineering-node engineering-store">{t.database}</div>}
    </figure>
  );
}

function Documentation({ t }) {
  return (
    <section className="site-section engineering-doc">
      <SectionHeading>{t.documentation}</SectionHeading>
      <h3>{t.fundamentals}</h3>
      <p>{t.learn}</p>
      <h3>{t.comparison}</h3>
      <div className="engineering-table">
        <table>
          <thead><tr>{t.columns.map((column) => <th key={column} scope="col">{column}</th>)}</tr></thead>
          <tbody>
            {architectures.map(({ name }, index) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{t.deployments[index]}</td>
                <td>{t.storage[index]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3>{t.tradeoffs}</h3>
      <ul className="lab-list">
        {architectures.map(({ name }, index) => <li key={name}><strong>{name}</strong><p>{t.tradeoffText[index]}</p></li>)}
      </ul>
      <h3>{t.decisions}</h3>
      <p>{t.decisionText}</p>
    </section>
  );
}

const modes = ["learn", "simulate", "experiment"];

export default function Playground({ t, initialMode }) {
  const [architectureIndex, setArchitectureIndex] = useState(0);
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [previewLog, setPreviewLog] = useState("");
  const architecture = architectures[architectureIndex];

  return (
    <>
      <nav className="engineering-modes" aria-label="Architecture Playground">
        {modes.map((mode, index) => (
          <a key={mode} href={`?mode=${mode}`} aria-current={initialMode === mode ? "page" : undefined}>{t.modes[index]}</a>
        ))}
      </nav>
      {initialMode === "learn" && <Documentation t={t} />}
      {initialMode === "experiment" && (
        <section className="site-section">
          <SectionHeading>{t.modes[2]}</SectionHeading>
          <p className="file-label">{t.soon}</p>
          <p>{t.future}</p>
        </section>
      )}
      {initialMode === "simulate" && (
        <section className="engineering-simulation">
          <p className="engineering-notice"><strong>{t.preview}.</strong> {t.mock}</p>
          <div className="engineering-workbench">
            <Topology architecture={architecture} t={t} />
            <aside className="engineering-config">
              <h2>{t.config}</h2>
              <label>
                {t.architecture}
                <select value={architectureIndex} onChange={(event) => setArchitectureIndex(Number(event.target.value))}>
                  {architectures.map(({ name }, index) => <option key={name} value={index}>{name}</option>)}
                </select>
              </label>
              <label>
                {t.faults}
                <select value={scenarioIndex} onChange={(event) => setScenarioIndex(Number(event.target.value))}>
                  {t.scenarios.map((scenario, index) => <option key={scenario} value={index}>{scenario}</option>)}
                </select>
              </label>
              <button className="btn-secondary" type="button" onClick={() => setPreviewLog(`${architecture.name} · ${t.scenarios[scenarioIndex]}`)}>{t.mark}</button>
              <button className="engineering-clear" type="button" disabled={!previewLog} onClick={() => setPreviewLog("")}>{t.reset}</button>
            </aside>
          </div>
          <div className="engineering-output">
            <section>
              <h2>{t.metrics}</h2>
              <dl>
                {t.measurements.map((name) => <div key={name}><dt>{name}</dt><dd>—</dd></div>)}
              </dl>
            </section>
            <section>
              <h2>{t.logs}</h2>
              <p role="status">{previewLog ? `${t.selected} — ${previewLog}` : t.waiting}</p>
            </section>
          </div>
        </section>
      )}
    </>
  );
}
