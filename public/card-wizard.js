(() => {
  const data = {
    en: {
      ui: {
        brandSub: "FINTECH PROGRAMME CONSULTANCY",
        partnerLed: "PARTNER LED",
        heroHeadline: "The right programme. The right partners.",
        heroDesc:
          "We help fintechs shape global card propositions and connect with suitable regulated issuing and infrastructure partners.",
        back: "← Back",
        next: "Next stage →",
        restart: "Start again ↻",
        disclaimer:
          "Programme availability, partners, markets, features and compliance requirements depend on scope, partner approval and applicable regulations. Card visual is illustrative.",
      },
      steps: [
        {
          type: "grid",
          tag: "YOUR USE CASE",
          question: "Who do you want to serve?",
          subtitle: "Choose a business type to explore a potential card programme.",
          options: [
            {
              label: "Fintech & wallet",
              title: "Add global card spending to your wallet",
              desc: "Offer eligible customers card spending linked to approved stablecoin funding.",
            },
            {
              label: "Freelancer platform",
              title: "Connect international earnings to daily spending",
              desc: "Explore global card utility for eligible freelancers and remote workers.",
            },
            {
              label: "Global payroll",
              title: "Support internationally distributed teams",
              desc: "Explore approved card spending for international workers.",
            },
            {
              label: "Digital platform",
              title: "Bring card functionality into your app",
              desc: "Develop a branded card proposition integrated with your customer experience",
            },
          ],
        },
        {
          type: "grid",
          tag: "CARD FORMAT",
          question: "Which card format do you need?",
          subtitle: "Select the primary form factor for your launch.",
          options: [
            {
              label: "Virtual card 💳",
              title: "Virtual card",
              desc: "Digital-first issuance for approved users.",
            },
            {
              label: "Physical card 📦",
              title: "Tangible brand presence",
              desc: "Custom-branded plastic or metal cards with global fulfillment options.",
            },
            {
              label: "Mobile wallets 📱",
              title: "Mobile wallets",
              desc: "Apple Pay and Google Pay where supported and approved.",
            },
            {
              label: "Controls 🛡️",
              title: "Controls",
              desc: "Programme-approved limits and transaction controls.",
            },
          ],
        },
        {
          type: "funding",
          tag: "FUNDING JOURNEY",
          question: "Explore a stablecoin funding journey",
          subtitle:
            "Choose a digital dollar to see an illustrative journey. The funding model and supported assets depend on the selected partner and programme.",
          amountLabel: "Illustrative USD amount",
          valuePrefix: "ILLUSTRATIVE VALUE · ",
          advanceLabel: "Advance transaction →",
          assets: ["USDC", "USDT"],
          stages: [
            {
              title: "1. Customer wallet",
              desc: "The customer controls eligible USDC or USDT funds in a supported self-custodial wallet.",
            },
            {
              title: "2. Approved card funding",
              desc: "Eligible balances are allocated for card settlement according to programme rules.",
            },
            {
              title: "3. Card transaction",
              desc: "Authorisation runs against card limits, controls, and network rules.",
            },
            {
              title: "4. Merchant payment",
              desc: "Settlement completes through the issuing partner and card scheme.",
            },
          ],
        },
        {
          type: "delivery",
          tag: "PARTNER DELIVERY",
          question: "How our consultancy helps deliver the programme",
          subtitle: "",
          items: [
            {
              title: "1. Define the opportunity",
              desc: "Set the customer use case, target markets and commercial scope.",
            },
            {
              title: "2. Find the right partner fit",
              desc: "Assess suitable regulated issuing and infrastructure partners for the programme requirements.",
            },
            {
              title: "3. Align responsibilities",
              desc: "Coordinate requirements across the client, programme partner and relevant compliance teams.",
            },
            {
              title: "4. Coordinate delivery",
              desc: "Manage product requirements, integrations, testing, operations and partner dependencies.",
            },
            {
              title: "5. Prepare for launch",
              desc: "Support a phased pilot and rollout following partner approvals and operational sign-off.",
            },
          ],
        },
        {
          type: "summary",
          tag: "NEXT STEPS",
          question: "Build the right card proposition",
          subtitle:
            "Not Your Usual Fintech is an independent fintech consultancy. We work with suitable regulated issuing and infrastructure partners to develop card programmes that fit your markets, customers and operating model.",
          supportLabel: "We support:",
          supportText:
            "Partner selection · Programme design · Requirements · Implementation · Launch coordination",
          ctaLabel: "Discuss your programme ↗",
          ctaHref: "/consult",
        },
      ],
    },
    es: {
      ui: {
        brandSub: "CONSULTORÍA DE PROGRAMAS FINTECH",
        partnerLed: "LIDERADO POR SOCIOS",
        heroHeadline: "El programa correcto. Los socios correctos.",
        heroDesc:
          "Ayudamos a fintechs a diseñar propuestas globales de tarjetas y conectar con socios emisores e infraestructura regulada.",
        back: "← Atrás",
        next: "Siguiente paso →",
        restart: "Empezar de nuevo ↻",
        disclaimer:
          "La disponibilidad del programa, socios, mercados, funciones y requisitos de cumplimiento dependen del alcance y aprobación regulatoria. La tarjeta es ilustrativa.",
      },
      steps: [
        {
          type: "grid",
          tag: "TU CASO DE USO",
          question: "¿A quién quieres atender?",
          subtitle: "Elige un tipo de negocio para explorar un posible programa de tarjetas.",
          options: [
            {
              label: "Fintech y billetera",
              title: "Añade pagos globales con tarjeta a tu wallet",
              desc: "Ofrece a tus clientes elegibles gastos con tarjeta vinculados a fondos aprobados en stablecoins.",
            },
            {
              label: "Plataforma freelancer",
              title: "Conecta ingresos internacionales al gasto diario",
              desc: "Explora utilidad global de tarjeta para freelancers y trabajadores remotos elegibles.",
            },
            {
              label: "Nómina global",
              title: "Soporta equipos distribuidos internacionalmente",
              desc: "Explora gastos aprobados con tarjeta para equipos internacionales.",
            },
            {
              label: "Plataforma digital",
              title: "Integra tarjetas en tu app",
              desc: "Desarrolla una propuesta de tarjeta alineada con la experiencia de tus clientes.",
            },
          ],
        },
        {
          type: "grid",
          tag: "FORMATO DE TARJETA",
          question: "¿Qué formato de tarjeta necesitas?",
          subtitle: "Selecciona el formato principal para tu lanzamiento.",
          options: [
            {
              label: "Tarjeta virtual 💳",
              title: "Tarjeta virtual",
              desc: "Emisión digital primero para usuarios aprobados.",
            },
            {
              label: "Tarjeta física 📦",
              title: "Presencia tangible de marca",
              desc: "Tarjetas físicas o metálicas con opciones de envío global.",
            },
            {
              label: "Billeteras móviles 📱",
              title: "Billeteras móviles",
              desc: "Apple Pay y Google Pay donde esté soportado y aprobado.",
            },
            {
              label: "Controles 🛡️",
              title: "Controles",
              desc: "Límites y controles transaccionales aprobados por el programa.",
            },
          ],
        },
        {
          type: "funding",
          tag: "FLUJO DE FONDEO",
          question: "Explora un flujo de fondeo con stablecoins",
          subtitle:
            "Elige un dólar digital para ver un recorrido ilustrativo. El modelo y los activos dependen del socio y programa.",
          amountLabel: "Monto ilustrativo en USD",
          valuePrefix: "VALOR ILUSTRATIVO · ",
          advanceLabel: "Avanzar transacción →",
          assets: ["USDC", "USDT"],
          stages: [
            {
              title: "1. Billetera del cliente",
              desc: "El cliente controla fondos elegibles en USDC o USDT en una billetera autocustodiada.",
            },
            {
              title: "2. Fondeo aprobado de tarjeta",
              desc: "Los saldos elegibles se asignan para liquidación según las reglas del programa.",
            },
            {
              title: "3. Transacción con tarjeta",
              desc: "La autorización valida límites, controles y reglas de red.",
            },
            {
              title: "4. Pago al comercio",
              desc: "La liquidación finaliza a través del socio emisor y la red de tarjetas.",
            },
          ],
        },
        {
          type: "delivery",
          tag: "ENTREGA CON SOCIOS",
          question: "Cómo nuestra consultoría ayuda a entregar el programa",
          subtitle: "",
          items: [
            {
              title: "1. Definir la oportunidad",
              desc: "Delimitar caso de uso, mercados objetivo y alcance comercial.",
            },
            {
              title: "2. Encontrar el socio adecuado",
              desc: "Evaluar emisores regulados e infraestructura compatible con los requisitos.",
            },
            {
              title: "3. Alinear responsabilidades",
              desc: "Coordinar requisitos entre cliente, socio del programa y cumplimiento.",
            },
            {
              title: "4. Coordinar la entrega",
              desc: "Gestionar producto, integraciones, pruebas, operación y dependencias.",
            },
            {
              title: "5. Preparar el lanzamiento",
              desc: "Acompañar piloto escalonado y salida a producción tras aprobaciones.",
            },
          ],
        },
        {
          type: "summary",
          tag: "PRÓXIMOS PASOS",
          question: "Construye la propuesta de tarjeta adecuada",
          subtitle:
            "Not Your Usual Fintech es una consultoría independiente. Trabajamos con socios emisores e infraestructura regulada para diseñar programas adaptados a tu mercado.",
          supportLabel: "Acompañamos:",
          supportText:
            "Selección de socios · Diseño del programa · Requisitos · Implementación · Coordinación de lanzamiento",
          ctaLabel: "Hablar sobre tu programa ↗",
          ctaHref: "#contact",
        },
      ],
    },
  };

  const root = document.getElementById("card-wizard");
  if (!root) return;

  let lang = "en";
  let currentStep = 0;
  const selections = [0, 0, 0, 0, 0];
  let assetIdx = 0;
  let amount = 250;
  let txStage = 0;

  const brandSub = root.querySelector(".brand-sub");
  const pillBadge = root.querySelector(".pill-badge");
  const heroHeadline = root.querySelector(".hero-headline");
  const heroDesc = root.querySelector(".hero-desc");
  const disclaimer = root.querySelector(".widget-disclaimer");
  const counterEl = root.querySelector(".step-counter");
  const tagEl = root.querySelector(".step-tag");
  const questionEl = root.querySelector(".step-question");
  const subtitleEl = root.querySelector(".step-subtitle");
  const optionsGrid = root.querySelector(".options-grid");
  const infoCallout = root.querySelector(".info-callout");
  const btnBack = root.querySelector(".btn-back");
  const btnNext = root.querySelector(".btn-next");
  const bars = root.querySelectorAll(".progress-bars .bar");
  const langBtns = root.querySelectorAll(".lang-btn");

  const escapeHtml = (str) =>
    String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  function render() {
    const locale = data[lang];
    const ui = locale.ui;
    const step = locale.steps[currentStep];

    if (brandSub) brandSub.textContent = ui.brandSub;
    if (pillBadge) pillBadge.textContent = ui.partnerLed;
    if (heroHeadline) heroHeadline.textContent = ui.heroHeadline;
    if (heroDesc) heroDesc.textContent = ui.heroDesc;
    if (disclaimer) disclaimer.textContent = ui.disclaimer;

    if (btnBack) {
      btnBack.textContent = ui.back;
      btnBack.disabled = currentStep === 0;
    }
    if (btnNext) {
      btnNext.textContent = currentStep === 4 ? ui.restart : ui.next;
    }

    if (counterEl) counterEl.textContent = `0${currentStep + 1} / 05`;
    if (tagEl) tagEl.textContent = step.tag;
    if (questionEl) questionEl.textContent = step.question;
    if (subtitleEl) {
      subtitleEl.textContent = step.subtitle;
      subtitleEl.style.display = step.subtitle ? "" : "none";
    }

    bars.forEach((bar, i) => {
      bar.classList.toggle("active", i <= currentStep);
    });

    if (!optionsGrid || !infoCallout) return;
    optionsGrid.innerHTML = "";
    infoCallout.innerHTML = "";
    infoCallout.style.display = "none";
    optionsGrid.classList.remove("grid-2x2", "stack-col");

    if (step.type === "grid") {
      optionsGrid.classList.add("grid-2x2");
      const selectedIdx = selections[currentStep];

      step.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `option-btn${i === selectedIdx ? " selected" : ""}`;
        btn.textContent = opt.label;
        btn.addEventListener("click", () => {
          selections[currentStep] = i;
          render();
        });
        optionsGrid.appendChild(btn);
      });

      const activeOpt = step.options[selectedIdx];
      infoCallout.style.display = "";
      infoCallout.innerHTML = `
        <strong class="callout-title">${escapeHtml(activeOpt.title)}</strong>
        <p class="callout-desc">${escapeHtml(activeOpt.desc)}</p>
      `;
    } else if (step.type === "funding") {
      optionsGrid.classList.add("stack-col");
      const asset = step.assets[assetIdx] || "USDC";

      const controlsWrap = document.createElement("div");
      controlsWrap.className = "funding-controls";
      controlsWrap.innerHTML = `
        <div class="asset-pills">
          ${step.assets
            .map(
              (a, i) =>
                `<button type="button" class="asset-pill${i === assetIdx ? " active" : ""}" data-asset="${i}">${escapeHtml(a)}</button>`
            )
            .join("")}
        </div>
        <label class="amount-label">
          <span>${escapeHtml(step.amountLabel)}</span>
          <input type="number" class="amount-input" min="1" step="10" value="${amount}" />
        </label>
        <div class="value-box">
          <span class="value-meta">${escapeHtml(step.valuePrefix + asset)}</span>
          <strong class="value-amount">$${Number(amount || 0).toLocaleString("en-US")}</strong>
        </div>
      `;
      optionsGrid.appendChild(controlsWrap);

      controlsWrap.querySelectorAll(".asset-pill").forEach((pill) => {
        pill.addEventListener("click", () => {
          assetIdx = Number(pill.getAttribute("data-asset")) || 0;
          render();
        });
      });

      const input = controlsWrap.querySelector(".amount-input");
      input?.addEventListener("input", (e) => {
        const val = Number(e.target.value);
        amount = Number.isFinite(val) && val >= 0 ? val : 0;
        const valBox = controlsWrap.querySelector(".value-amount");
        if (valBox) valBox.textContent = `$${amount.toLocaleString("en-US")}`;
      });

      step.stages.forEach((stage, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `stage-card${i === txStage ? " selected" : ""}`;
        btn.innerHTML = `
          <strong class="stage-title">${escapeHtml(stage.title)}</strong>
          <span class="stage-desc">${escapeHtml(stage.desc)}</span>
        `;
        btn.addEventListener("click", () => {
          txStage = i;
          render();
        });
        optionsGrid.appendChild(btn);
      });

      const advanceBtn = document.createElement("button");
      advanceBtn.type = "button";
      advanceBtn.className = "advance-btn";
      advanceBtn.textContent = step.advanceLabel;
      advanceBtn.addEventListener("click", () => {
        txStage = (txStage + 1) % step.stages.length;
        render();
      });
      optionsGrid.appendChild(advanceBtn);
    } else if (step.type === "delivery") {
      optionsGrid.classList.add("stack-col");
      step.items.forEach((item) => {
        const card = document.createElement("div");
        card.className = "delivery-card";
        card.innerHTML = `
          <strong class="stage-title">${escapeHtml(item.title)}</strong>
          <p class="stage-desc">${escapeHtml(item.desc)}</p>
        `;
        optionsGrid.appendChild(card);
      });
    } else if (step.type === "summary") {
      optionsGrid.classList.add("stack-col");
      infoCallout.style.display = "";
      infoCallout.innerHTML = `
        <p class="callout-desc"><strong>${escapeHtml(step.supportLabel)}</strong> ${escapeHtml(step.supportText)}</p>
      `;

      const cta = document.createElement("a");
      cta.className = "cta-primary";
      cta.href = step.ctaHref;
      cta.textContent = step.ctaLabel;
      cta.addEventListener("click", (e) => {
        const target = document.querySelector(step.ctaHref);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth" });
        }
      });
      optionsGrid.appendChild(cta);
    }
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextLang = btn.textContent.trim().toLowerCase().startsWith("esp")
        ? "es"
        : "en";
      if (nextLang === lang) return;
      lang = nextLang;
      langBtns.forEach((b) => b.classList.toggle("active", b === btn));
      render();
    });
  });

  btnBack?.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep -= 1;
      render();
    }
  });

  btnNext?.addEventListener("click", () => {
    if (currentStep < 4) {
      currentStep += 1;
    } else {
      currentStep = 0;
      txStage = 0;
    }
    render();
  });

  render();
})();