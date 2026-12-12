"use strict";
(() => {
  const scenarios = {
    recruit:{
      id:"CASE 01 / HIRING", title:"The upfront fee", level:"risk", status:"Warning signs present",
      summary:"An applicant receives an unexpected message about an internship. The sender asks for an onboarding payment before the applicant can confirm the offer through the company’s hiring portal.",
      signals:[["Upfront payment","Someone is asking for money before you can confirm there is a real position."],["Unverified sender","The message alone does not establish any connection to the employer."]],
      actions:["Do not send money or personal documents.","Look up the employer’s careers page independently and verify the job and recruiter."]
    },
    signin:{
      id:"CASE 02 / ACCOUNT", title:"The sign-in alert", level:"check", status:"Verify independently",
      summary:"A person who was not trying to sign in gets a message claiming there is an account problem. The notice urges a fast response. The person has not checked the official app yet.",
      signals:[["Unexpected contact","A message can announce a real problem or simply claim one. Check whether the service itself shows an alert."],["Pressure to hurry","A short deadline is not a substitute for verifying who sent the notice."]],
      actions:["Open the official app or website yourself rather than using the message.","Do not share a sign-in code or password with anyone who contacts you."]
    },
    receipt:{
      id:"CASE 03 / PURCHASE", title:"The expected receipt", level:"none", status:"No obvious warning signs",
      summary:"A shopper has just placed an order. A routine receipt arrives with details that match the order shown in the retailer’s app. It asks for no extra payment or personal information.",
      signals:[["Expected context","The timing and order details match a purchase the person actually made."],["No added request","The receipt does not ask the recipient to send money, sign in, or share personal information."]],
      actions:["Check the order in the retailer’s app if anything looks wrong.","Treat unexpected follow-up requests as a separate message to verify."]
    }
  };
  const get = id => document.getElementById(id);
  const buttons = Array.from(document.querySelectorAll("button[data-case]"));
  function render(id) {
    if (!Object.prototype.hasOwnProperty.call(scenarios,id)) return;
    const scene = scenarios[id];
    for (const button of buttons) button.setAttribute("aria-pressed",String(button.dataset.case === id));
    get("case-id").textContent = scene.id;
    get("case-title").textContent = scene.title;
    get("case-status").textContent = scene.status;
    get("case-status").dataset.level = scene.level;
    get("case-summary").textContent = scene.summary;
    get("signals").replaceChildren(...scene.signals.map(([label,body]) => {
      const row = document.createElement("li");
      const title = document.createElement("strong");
      const detail = document.createElement("span");
      title.textContent = label;
      detail.textContent = body;
      row.append(title,detail);
      return row;
    }));
    get("actions").replaceChildren(...scene.actions.map(action => {
      const row = document.createElement("li");
      row.textContent = action;
      return row;
    }));
    get("announcement").textContent = scene.title + ". " + scene.status + ".";
    const panel = get("result");
    panel.classList.remove("flash");
    void panel.offsetWidth;
    panel.classList.add("flash");
  }
  for (const button of buttons) button.addEventListener("click",() => render(button.dataset.case));
})();