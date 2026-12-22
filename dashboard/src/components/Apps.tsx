import React from "react";
import "./Apps.css";

const apps = [
  {
    name: "Console",
    tag: "Backoffice",
    description:
      "The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations.",
    link: "https://console.zerodha.com",
    color: "#387ed1",
  },
  {
    name: "Coin",
    tag: "Mutual Funds",
    description:
      "Buy direct mutual funds online, commission-free, delivered directly to your Demat account.",
    link: "https://coin.zerodha.com",
    color: "#22ab94",
  },
  {
    name: "Kite Connect",
    tag: "APIs",
    description:
      "Build powerful trading platforms and experiences with super simple HTTP/JSON APIs.",
    link: "https://kite.trade",
    color: "#ff5722",
  },
  {
    name: "Varsity",
    tag: "Education",
    description:
      "An easy-to-grasp collection of stock market lessons with in-depth coverage and illustrations.",
    link: "https://zerodha.com/varsity",
    color: "#5b6be1",
  },
  {
    name: "Sensibull",
    tag: "Options",
    description:
      "Options trading platform to create strategies, analyze positions, and track open interest.",
    link: "https://sensibull.com",
    color: "#f59e0b",
  },
  {
    name: "Streak",
    tag: "Algo",
    description:
      "Systematic trading platform that allows you to create and backtest strategies without coding.",
    link: "https://streak.tech",
    color: "#10b981",
  },
  {
    name: "smallcase",
    tag: "Baskets",
    description:
      "Thematic investing platform to invest in diversified baskets of stocks or ETFs.",
    link: "https://smallcase.com",
    color: "#1d4ed8",
  },
  {
    name: "Ditto",
    tag: "Insurance",
    description:
      "Personalized advice on life and health insurance. No spam and no mis-selling.",
    link: "https://joinditto.in",
    color: "#0ea5e9",
  },
];

const Apps = () => {
  return (
    <div className="kite-apps">
      <div className="kite-apps-header">
        <h3 className="kite-apps-title">Apps</h3>
        <span className="kite-apps-count">{apps.length} connected</span>
      </div>

      <hr className="kite-apps-divider" />

      <div className="kite-apps-grid">
        {apps.map((app) => (
          <a
            key={app.name}
            href={app.link}
            target="_blank"
            rel="noreferrer"
            className="kite-app-card"
          >
            <div className="kite-app-top">
              <div
                className="kite-app-logo"
                style={{ backgroundColor: `${app.color}14`, color: app.color }}
              >
                {app.name.charAt(0).toUpperCase()}
              </div>
              <span className="kite-app-tag">{app.tag}</span>
            </div>

            <div className="kite-app-name">{app.name}</div>
            <p className="kite-app-desc">{app.description}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default Apps;