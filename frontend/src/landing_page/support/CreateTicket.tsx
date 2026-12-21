import React from "react";
import "./CreateTicket.css";

const TICKET_TOPICS = [
  {
    title: "Account Opening",
    icon: "fa-solid fa-circle-plus",
    links: [
      "Resident individual",
      "Minor",
      "Non Resident Indian (NRI)",
      "Company, Partnership, HUF and LLP",
      "Glossary",
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-regular fa-user",
    links: [
      "Your Profile",
      "Account modification",
      "Client Master Report (CMR) and Depository Participant (DP)",
      "Nomination",
      "Transfer and conversion of securities",
    ],
  },
  {
    title: "Kite",
    icon: "fa-solid fa-chart-simple",
    links: [
      "IPO",
      "Trading FAQs",
      "Margin Trading Facility (MTF) and Margins",
      "Charts and orders",
      "Alerts and Nudges",
      "General",
    ],
  },
  {
    title: "Funds",
    icon: "fa-regular fa-credit-card",
    links: [
      "Add money",
      "Withdraw money",
      "Add bank accounts",
      "eMandates",
    ],
  },
  {
    title: "Console",
    icon: "fa-solid fa-circle-notch",
    links: [
      "Portfolio",
      "Corporate actions",
      "Funds statement",
      "Reports",
      "Profile",
      "Segments",
    ],
  },
  {
    title: "Coin",
    icon: "fa-regular fa-circle-dot",
    links: [
      "Mutual funds",
      "National Pension Scheme (NPS)",
      "Fixed Deposit (FD)",
      "Features on Coin",
      "Payments and Orders",
      "General",
    ],
  },
];

function CreateTicket() {
  return (
    <div className="container create-ticket">
      <div className="row p-5 mt-4 mb-5">
        <h1 className="fs-4 fw-normal text-muted mb-5">
          To create a ticket, select a relevant topic
        </h1>

        {TICKET_TOPICS.map((topic) => (
          <div className="col-12 col-md-4 mb-5 pe-4" key={topic.title}>
            <h4 className="ticket-heading mb-4">
              <i className={`${topic.icon} me-2`} aria-hidden="true"></i>
              {topic.title}
            </h4>
            <ul className="list-unstyled ticket-links">
              {topic.links.map((label) => (
                <li key={label}>
                  <a href="#">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;