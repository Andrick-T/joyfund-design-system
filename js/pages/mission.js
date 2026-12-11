import { getLanguage, onLanguageChange } from "../core/i18n.js";

export function initMission() {
  const root = document.querySelector(".mission-hero");
  if (!root) return;

  const narratives = {
    fr: [
      {
        eyebrow: "Une idée, pas un récit fondateur",
        pages: [
          {
            heading: "Rapprocher le soutien des soins.",
            image:
              "../joyfund-prototype-assets/images/community-support/community-volunteers.jpg",
            alt: "Photographie illustrative de bénévoles réunis",
            caption: "Solidarité communautaire · Image illustrative",
            paragraphs: [
              "JoyFund part d’une question concrète : comment la solidarité peut-elle aider une femme enceinte à accéder aux soins essentiels lorsque le coût ou la distance fait obstacle ?",
              "Les informations disponibles ne documentent pas l’histoire de fondation de l’organisation. Ce récit présente donc la raison d’être du modèle, et non une biographie ou une chronologie officielle.",
            ],
          },
          {
            heading: "Une réponse centrée sur la dignité.",
            image:
              "../joyfund-prototype-assets/images/healthcare/doctor-clinic-consultation.jpg",
            alt: "Photographie illustrative d’une consultation de santé",
            caption: "Soins de santé · Image illustrative",
            paragraphs: [
              "Le modèle vise à relier des besoins de santé maternelle et néonatale documentés à des personnes qui souhaitent les soutenir, sans exposer publiquement des informations médicales privées.",
              "L’objectif est simple : rendre le parcours plus compréhensible, plus proche et plus responsable, tout en respectant les choix et la dignité de chaque personne.",
            ],
          },
        ],
      },
      {
        eyebrow: "Les barrières sont souvent cumulatives",
        pages: [
          {
            heading: "Le coût ne se limite pas à une consultation.",
            image:
              "../joyfund-prototype-assets/images/healthcare/nurse-providing-care.jpg",
            alt: "Photographie illustrative de soins de santé",
            caption: "Accompagnement en santé · Image illustrative",
            paragraphs: [
              "Les frais de consultation, d’examens, de médicaments ou de soins autour de la naissance peuvent s’additionner. Pour les femmes enceintes vulnérables et les familles disposant de peu de ressources, chaque dépense peut influencer l’accès au bon niveau de prise en charge.",
              "La situation et les besoins diffèrent d’une personne à l’autre : ils doivent être évalués et vérifiés au cas par cas.",
            ],
          },
          {
            heading: "La distance peut aussi retarder les soins.",
            image:
              "../joyfund-prototype-assets/images/frontline/social-worker-field-visit.jpg",
            alt: "Photographie illustrative d’une visite de terrain",
            caption: "Accès de proximité · Image illustrative",
            paragraphs: [
              "Le transport vers une structure adaptée ajoute des frais et du temps. L’éloignement, la disponibilité des soins ou la difficulté à identifier un établissement approprié peuvent rendre un parcours déjà exigeant encore plus complexe.",
              "Une communauté mobilisée autour de coûts et de besoins vérifiés peut aider à réduire ces obstacles pratiques, sans prétendre remplacer les services de santé.",
            ],
          },
        ],
      },
      {
        eyebrow: "Un modèle conçu pour la responsabilité",
        pages: [
          {
            heading: "Comprendre et vérifier le besoin.",
            image:
              "../joyfund-prototype-assets/images/frontline/volunteers-documenting-work.jpg",
            alt: "Photographie illustrative de personnes documentant un travail collectif",
            caption: "Suivi de terrain · Image illustrative",
            paragraphs: [
              "Le modèle prévoit de présenter un besoin avec le contexte nécessaire, tout en limitant les détails personnels. Les coûts concernés sont destinés à être confirmés auprès des structures de soins pertinentes.",
              "Une information claire aide les personnes à comprendre ce qui est connu, ce qui doit encore être confirmé et comment elles peuvent participer.",
            ],
          },
          {
            heading: "Faire parvenir le soutien aux soins.",
            image:
              "../joyfund-prototype-assets/images/healthcare/hospital-team.jpg",
            alt: "Photographie illustrative d’une équipe de soins",
            caption: "Équipe de soins · Image illustrative",
            paragraphs: [
              "JoyFund repose sur un financement porté par la communauté. Lorsque cela s’applique, le soutien est destiné à être versé directement au prestataire pour des coûts de soins vérifiés, plutôt que remis en espèces sans restriction.",
              "Cette maquette n’exécute aucun paiement et ne présente aucun résultat de campagne comme réel.",
            ],
          },
        ],
      },
    ],
    en: [
      {
        eyebrow: "An idea, not a founding story",
        pages: [
          {
            heading: "Bring support closer to care.",
            image:
              "../joyfund-prototype-assets/images/community-support/community-volunteers.jpg",
            alt: "Illustrative photograph of volunteers gathered together",
            caption: "Community solidarity · Illustrative image",
            paragraphs: [
              "JoyFund begins with a practical question: how can community solidarity help a pregnant woman reach essential care when cost or distance gets in the way?",
              "The information available does not document the organisation’s founding history. This narrative explains the rationale for the model, not an official biography or timeline.",
            ],
          },
          {
            heading: "A response grounded in dignity.",
            image:
              "../joyfund-prototype-assets/images/healthcare/doctor-clinic-consultation.jpg",
            alt: "Illustrative photograph of a healthcare consultation",
            caption: "Healthcare · Illustrative image",
            paragraphs: [
              "The model aims to connect documented maternal and newborn health needs with people who want to support them, without exposing private medical information in public.",
              "The goal is straightforward: make the pathway more understandable, more local and more responsible, while respecting each person’s choices and dignity.",
            ],
          },
        ],
      },
      {
        eyebrow: "Barriers often compound",
        pages: [
          {
            heading: "The cost is more than one consultation.",
            image:
              "../joyfund-prototype-assets/images/healthcare/nurse-providing-care.jpg",
            alt: "Illustrative photograph of healthcare",
            caption: "Care and support · Illustrative image",
            paragraphs: [
              "Consultations, tests, medicines and care around birth can all add to the cost. For vulnerable pregnant women and families with limited resources, each expense can affect access to the appropriate level of care.",
              "Needs and circumstances differ from person to person; they must be assessed and verified individually.",
            ],
          },
          {
            heading: "Distance can delay access, too.",
            image:
              "../joyfund-prototype-assets/images/frontline/social-worker-field-visit.jpg",
            alt: "Illustrative photograph of a field visit",
            caption: "Local access · Illustrative image",
            paragraphs: [
              "Travel to an appropriate facility brings additional cost and time. Distance, the availability of care or difficulty identifying a suitable facility can make an already demanding journey more complex.",
              "A community organised around verified needs and costs can help address practical barriers without claiming to replace healthcare services.",
            ],
          },
        ],
      },
      {
        eyebrow: "A model designed for responsibility",
        pages: [
          {
            heading: "Understand and verify the need.",
            image:
              "../joyfund-prototype-assets/images/frontline/volunteers-documenting-work.jpg",
            alt: "Illustrative photograph of people documenting community work",
            caption: "Field follow-up · Illustrative image",
            paragraphs: [
              "The model is intended to present a need with relevant context while limiting personal details. Relevant costs are meant to be confirmed with the appropriate care providers.",
              "Clear information helps people understand what is known, what still needs to be confirmed and how they may take part.",
            ],
          },
          {
            heading: "Direct support towards care.",
            image:
              "../joyfund-prototype-assets/images/healthcare/hospital-team.jpg",
            alt: "Illustrative photograph of a healthcare team",
            caption: "Healthcare team · Illustrative image",
            paragraphs: [
              "JoyFund is based on community-powered financing. Where applicable, support is intended to go directly to the provider for verified care costs rather than being handed out as unrestricted cash.",
              "This prototype does not process payments or present campaign outcomes as real.",
            ],
          },
        ],
      },
    ],
  };

  const stages = {
    fr: [
      {
        title: "Notre mission",
        icon: "../joyfund-prototype-assets/icons/operations/heart-pulse.svg",
        image:
          "../joyfund-prototype-assets/images/healthcare/doctor-clinic-consultation.jpg",
        alt: "Photographie illustrative d’une consultation de santé",
        text: "Aider les femmes enceintes vulnérables à surmonter les obstacles financiers et de dernier kilomètre qui les séparent des soins maternels et néonataux essentiels.",
        detail:
          "La communauté se mobilise autour de besoins et de coûts vérifiés; lorsque cela s’applique, le soutien est versé directement aux prestataires.",
      },
      {
        title: "Notre vision",
        icon: "../joyfund-prototype-assets/icons/campaigns/target.svg",
        image:
          "../joyfund-prototype-assets/images/community-support/neighbors-solidarity.jpg",
        alt: "Photographie illustrative de solidarité entre voisins",
        text: "Un avenir où le coût ou la distance est moins susceptible d’empêcher une femme d’accéder à des soins maternels et néonataux adaptés.",
        detail:
          "Cette aspiration exprime la direction du modèle; elle ne constitue ni une promesse de résultat ni un engagement mesuré.",
      },
      {
        title: "Notre approche",
        icon: "../joyfund-prototype-assets/icons/operations/clipboard-check.svg",
        image:
          "../joyfund-prototype-assets/images/frontline/social-worker-field-visit.jpg",
        alt: "Photographie illustrative d’une visite de terrain",
        text: "Rendre les besoins compréhensibles, vérifier les coûts pertinents avec les structures de soins et permettre aux communautés de contribuer.",
        detail:
          "Le modèle privilégie, lorsque cela s’applique, un paiement documenté au prestataire plutôt qu’une remise d’espèces sans restriction.",
      },
      {
        title: "Notre engagement",
        icon: "../joyfund-prototype-assets/icons/operations/shield-check.svg",
        image:
          "../joyfund-prototype-assets/images/healthcare/hospital-team.jpg",
        alt: "Photographie illustrative d’une équipe de soins",
        text: "Traiter chaque personne avec dignité, protéger la confidentialité et distinguer clairement les faits vérifiés des intentions.",
        detail:
          "Aucune photographie ne représente une bénéficiaire JoyFund; cette maquette ne traite pas de paiement et ne revendique aucun résultat.",
      },
    ],
    en: [
      {
        title: "Our Mission",
        icon: "../joyfund-prototype-assets/icons/operations/heart-pulse.svg",
        image:
          "../joyfund-prototype-assets/images/healthcare/doctor-clinic-consultation.jpg",
        alt: "Illustrative photograph of a healthcare consultation",
        text: "Help vulnerable pregnant women overcome the financial and last-mile barriers between them and essential maternal and newborn care.",
        detail:
          "Communities come together around verified needs and costs; where applicable, support is paid directly to providers.",
      },
      {
        title: "Our Vision",
        icon: "../joyfund-prototype-assets/icons/campaigns/target.svg",
        image:
          "../joyfund-prototype-assets/images/community-support/neighbors-solidarity.jpg",
        alt: "Illustrative photograph of neighbours supporting one another",
        text: "A future where cost or distance is less likely to prevent a woman from reaching appropriate maternal and newborn care.",
        detail:
          "This aspiration describes the direction of the model; it is not a promise of outcomes or a measured commitment.",
      },
      {
        title: "Our Approach",
        icon: "../joyfund-prototype-assets/icons/operations/clipboard-check.svg",
        image:
          "../joyfund-prototype-assets/images/frontline/social-worker-field-visit.jpg",
        alt: "Illustrative photograph of a field visit",
        text: "Make needs understandable, verify relevant costs with care providers and enable communities to contribute.",
        detail:
          "Where applicable, the model favours a documented payment to the provider rather than unrestricted cash.",
      },
      {
        title: "Our Commitment",
        icon: "../joyfund-prototype-assets/icons/operations/shield-check.svg",
        image:
          "../joyfund-prototype-assets/images/healthcare/hospital-team.jpg",
        alt: "Illustrative photograph of a healthcare team",
        text: "Treat each person with dignity, protect privacy and distinguish verified facts from intentions.",
        detail:
          "No photograph depicts a JoyFund beneficiary; this prototype does not process payments or claim outcomes.",
      },
    ],
  };

  const plans = {
    fr: [
      {
        year: "2026",
        label: "Piste illustrative · 2026",
        theme: "Poser des bases responsables",
        description:
          "Exemple de réflexion : préciser les pratiques essentielles avant d’élargir le modèle.",
        image:
          "../joyfund-prototype-assets/images/frontline/volunteers-documenting-work.jpg",
        alt: "Photographie illustrative de personnes documentant un travail collectif",
        caption: "Organisation et suivi · Image illustrative",
        priorities: [
          "Valider les étapes d’identification et de vérification des besoins.",
          "Clarifier les garde-fous de confidentialité et de dignité.",
          "Tester la compréhension des parcours publics et de soutien.",
        ],
        note: "Ces éléments sont des placeholders de discussion, non des jalons approuvés.",
      },
      {
        year: "2027",
        label: "Piste illustrative · 2027",
        theme: "Renforcer les parcours d’accès",
        description:
          "Exemple de réflexion : mieux comprendre comment les besoins pratiques et les soins adaptés se rejoignent.",
        image:
          "../joyfund-prototype-assets/images/community-support/team-community-planning.jpg",
        alt: "Photographie illustrative d’une équipe en discussion",
        caption: "Concertation communautaire · Image illustrative",
        priorities: [
          "Explorer les obstacles de transport et de dernier kilomètre.",
          "Améliorer la clarté des informations sur les coûts pertinents.",
          "Évaluer les besoins de coordination avec les structures de soins.",
        ],
        note: "Aucun partenariat, calendrier ni objectif chiffré n’est confirmé.",
      },
      {
        year: "2028",
        label: "Piste illustrative · 2028",
        theme: "Apprendre et ajuster",
        description:
          "Exemple de réflexion : apprendre des parcours documentés avant de définir la suite.",
        image:
          "../joyfund-prototype-assets/images/community-support/community-volunteers.jpg",
        alt: "Photographie illustrative de bénévoles réunis",
        caption: "Action collective · Image illustrative",
        priorities: [
          "Examiner les retours et les informations vérifiables.",
          "Adapter le modèle aux apprentissages et aux besoins constatés.",
          "Définir avec soin ce qui peut être communiqué publiquement.",
        ],
        note: "Cette orientation ne constitue pas un engagement stratégique approuvé.",
      },
    ],
    en: [
      {
        year: "2026",
        label: "Illustrative direction · 2026",
        theme: "Establish responsible foundations",
        description:
          "A discussion example: clarify essential practices before expanding the model.",
        image:
          "../joyfund-prototype-assets/images/frontline/volunteers-documenting-work.jpg",
        alt: "Illustrative photograph of people documenting community work",
        caption: "Organisation and follow-up · Illustrative image",
        priorities: [
          "Validate how needs are identified and verified.",
          "Clarify safeguards for dignity and privacy.",
          "Test whether public and support journeys are understandable.",
        ],
        note: "These items are discussion placeholders, not approved milestones.",
      },
      {
        year: "2027",
        label: "Illustrative direction · 2027",
        theme: "Strengthen pathways to care",
        description:
          "A discussion example: better understand how practical needs connect with appropriate care.",
        image:
          "../joyfund-prototype-assets/images/community-support/team-community-planning.jpg",
        alt: "Illustrative photograph of a team in discussion",
        caption: "Community planning · Illustrative image",
        priorities: [
          "Explore transport and last-mile barriers.",
          "Improve clarity around relevant care costs.",
          "Assess coordination needs with healthcare facilities.",
        ],
        note: "No partnership, timeline or numerical target is confirmed.",
      },
      {
        year: "2028",
        label: "Illustrative direction · 2028",
        theme: "Learn and adapt",
        description:
          "A discussion example: learn from documented journeys before defining what comes next.",
        image:
          "../joyfund-prototype-assets/images/community-support/community-volunteers.jpg",
        alt: "Illustrative photograph of volunteers gathered together",
        caption: "Collective action · Illustrative image",
        priorities: [
          "Review feedback and information that can be verified.",
          "Adapt the model in response to learning and observed needs.",
          "Carefully define what can be communicated publicly.",
        ],
        note: "This direction is not an approved strategic commitment.",
      },
    ],
  };

  let activeNarrative = 0;
  let activeNarrativePage = 0;
  let activePlan = 0;
  let activeStage = 0;

  const narrativeImage = document.querySelector("#mission-narrative-image");
  const narrativeCaption = document.querySelector(
    "#mission-narrative-caption",
  );
  const narrativeEyebrow = document.querySelector(
    "#mission-narrative-eyebrow",
  );
  const narrativeHeading = document.querySelector(
    "#mission-narrative-heading",
  );
  const narrativeText = document.querySelector("#mission-narrative-text");
  const narrativePageLabel = document.querySelector(
    "#mission-narrative-page-label",
  );
  const narrativeProgressBar = document.querySelector(
    "#mission-narrative-progressbar",
  );
  const narrativePageButtons = document.querySelector(
    "#mission-narrative-page-buttons",
  );
  const previousNarrativeButton = document.querySelector(
    "#mission-narrative-prev",
  );
  const nextNarrativeButton = document.querySelector(
    "#mission-narrative-next",
  );
  const stageImage = document.querySelector("#mission-stage-image");
  const stageNavigation = document.querySelector("#mission-stage-navigation");
  const stageContent = document.querySelector("#mission-stage-content");
  const stageProgressBar = document.querySelector(
    "#mission-stage-progressbar",
  );
  const stageSnapPoints = document.querySelectorAll(
    ".mission-journey-snap-point",
  );
  const planImage = document.querySelector("#mission-plan-image");
  const planCaption = document.querySelector("#mission-plan-caption");
  const planLabel = document.querySelector("#mission-plan-label");
  const planTheme = document.querySelector("#mission-plan-theme");
  const planDescription = document.querySelector("#mission-plan-description");
  const planPriorities = document.querySelector("#mission-plan-priorities");
  const planNote = document.querySelector("#mission-plan-note");
  const planProgressBar = document.querySelector("#mission-plan-progressbar");

  function updateProgressBar(progressBar, current, total, valueText) {
    const progress = Math.round((current / Math.max(total, 1)) * 100);
    progressBar.setAttribute("aria-valuenow", String(progress));
    progressBar.setAttribute("aria-valuetext", valueText);
    progressBar.style.setProperty("--mission-progress", `${progress}%`);
  }

  function animatePanel(panel) {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof panel.animate !== "function"
    )
      return;
    panel.animate(
      [
        { opacity: 0.68, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      { duration: 480, easing: "cubic-bezier(0.2, 0, 0, 1)" },
    );
  }

  function renderNarrative() {
    const selectedNarrative = narratives[getLanguage()][activeNarrative];
    const page = selectedNarrative.pages[activeNarrativePage];
    narrativeImage.src = page.image;
    narrativeImage.alt = page.alt;
    narrativeCaption.textContent = page.caption;
    narrativeEyebrow.textContent = selectedNarrative.eyebrow;
    narrativeHeading.textContent = page.heading;
    narrativeText.replaceChildren();
    page.paragraphs.forEach(function (paragraph) {
      const element = document.createElement("p");
      element.textContent = paragraph;
      narrativeText.appendChild(element);
    });
    const pageNumber = activeNarrativePage + 1;
    const pageCount = selectedNarrative.pages.length;
    narrativePageLabel.textContent =
      getLanguage() === "fr"
        ? `Page ${pageNumber} sur ${pageCount}`
        : `Page ${pageNumber} of ${pageCount}`;
    updateProgressBar(
      narrativeProgressBar,
      pageNumber,
      pageCount,
      narrativePageLabel.textContent,
    );
    previousNarrativeButton.disabled = activeNarrativePage === 0;
    nextNarrativeButton.disabled =
      activeNarrativePage === selectedNarrative.pages.length - 1;
    narrativePageButtons.replaceChildren();
    selectedNarrative.pages.forEach(function (item, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mission-page-indicator";
      button.setAttribute(
        "aria-pressed",
        String(index === activeNarrativePage),
      );
      button.setAttribute(
        "aria-label",
        getLanguage() === "fr"
          ? `Afficher la page ${index + 1} : ${item.heading}`
          : `Show page ${index + 1}: ${item.heading}`,
      );
      button.addEventListener("click", function () {
        activeNarrativePage = index;
        renderNarrative();
        animatePanel(document.querySelector(".mission-narrative-panel"));
        narrativePageButtons.querySelectorAll("button")[index].focus();
      });
      narrativePageButtons.appendChild(button);
    });
    document
      .querySelectorAll("[data-narrative]")
      .forEach(function (button, index) {
        const selected = index === activeNarrative;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
  }

  function updateStageSelection() {
    const stage = stages[getLanguage()][activeStage];
    const stageCount = stages[getLanguage()].length;
    const desktopScrollytelling = window.matchMedia(
      "(min-width: 1024px) and (min-height: 700px)",
    ).matches;
    stageImage.classList.add("is-changing");
    stageImage.src = stage.image;
    stageImage.alt = stage.alt;
    updateProgressBar(
      stageProgressBar,
      activeStage + 1,
      stageCount,
      getLanguage() === "fr"
        ? `Étape ${activeStage + 1} sur ${stageCount} : ${stage.title}`
        : `Stage ${activeStage + 1} of ${stageCount}: ${stage.title}`,
    );
    window.requestAnimationFrame(function () {
      stageImage.classList.remove("is-changing");
    });
    stageNavigation
      .querySelectorAll("button")
      .forEach(function (button, index) {
        const selected = index === activeStage;
        button.setAttribute("aria-pressed", String(selected));
        button.setAttribute("data-arrived", String(index <= activeStage));
        if (selected) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
    stageContent
      .querySelectorAll(".mission-stage")
      .forEach(function (article, index) {
        const selected = index === activeStage;
        article.classList.toggle("is-active", selected);
        if (desktopScrollytelling)
          article.setAttribute("aria-hidden", String(!selected));
        else article.removeAttribute("aria-hidden");
      });
  }

  function renderStage() {
    const selectedStages = stages[getLanguage()];
    stageNavigation.replaceChildren();
    selectedStages.forEach(function (item, index) {
      const button = document.createElement("button");
      const icon = document.createElement("img");
      button.type = "button";
      button.className = "mission-stage-button";
      button.setAttribute("aria-label", item.title);
      button.setAttribute("title", item.title);
      button.setAttribute("aria-pressed", String(index === activeStage));
      button.setAttribute("data-arrived", String(index <= activeStage));
      icon.src = item.icon;
      icon.alt = "";
      icon.setAttribute("aria-hidden", "true");
      button.append(icon);
      button.addEventListener("click", function () {
        activeStage = index;
        updateStageSelection();
        const desktopScrollytelling = window.matchMedia(
          "(min-width: 1024px) and (min-height: 700px)",
        ).matches;
        const target = desktopScrollytelling
          ? stageSnapPoints[index]
          : document.querySelector(`#mission-stage-${index}`);
        const reduceMotion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        target.scrollIntoView({
          behavior: reduceMotion ? "auto" : "smooth",
          block: "center",
        });
      });
      stageNavigation.appendChild(button);
    });
    stageContent.replaceChildren();
    selectedStages.forEach(function (item, index) {
      const article = document.createElement("article");
      const number = document.createElement("span");
      const heading = document.createElement("h3");
      const text = document.createElement("p");
      const detail = document.createElement("p");
      article.className = "mission-stage";
      article.id = `mission-stage-${index}`;
      number.className = "mission-stage-number";
      number.textContent = `0${index + 1}`;
      heading.textContent = item.title;
      text.textContent = item.text;
      detail.textContent = item.detail;
      article.append(number, heading, text, detail);
      stageContent.appendChild(article);
      if (stageObserver) stageObserver.observe(article);
    });
    updateStageSelection();
  }

  function renderPlan() {
    const selectedPlan = plans[getLanguage()][activePlan];
    planImage.src = selectedPlan.image;
    planImage.alt = selectedPlan.alt;
    planCaption.textContent = selectedPlan.caption;
    planLabel.textContent = selectedPlan.label;
    planTheme.textContent = selectedPlan.theme;
    planDescription.textContent = selectedPlan.description;
    planNote.textContent = selectedPlan.note;
    updateProgressBar(
      planProgressBar,
      activePlan + 1,
      plans[getLanguage()].length,
      getLanguage() === "fr"
        ? `Année ${2026 + activePlan}, étape ${activePlan + 1} sur ${plans[getLanguage()].length}`
        : `Year ${2026 + activePlan}, step ${activePlan + 1} of ${plans[getLanguage()].length}`,
    );
    planPriorities.replaceChildren();
    selectedPlan.priorities.forEach(function (priority) {
      const item = document.createElement("li");
      item.textContent = priority;
      planPriorities.appendChild(item);
    });
    document
      .querySelectorAll("[data-year]")
      .forEach(function (button, index) {
        const selected = index === activePlan;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
  }

  document.querySelectorAll("[data-narrative]").forEach(function (button) {
    button.addEventListener("click", function () {
      activeNarrative = Number(button.dataset.narrative);
      activeNarrativePage = 0;
      renderNarrative();
      animatePanel(document.querySelector(".mission-narrative-panel"));
    });
  });
  previousNarrativeButton.addEventListener("click", function () {
    if (activeNarrativePage > 0) {
      activeNarrativePage--;
      renderNarrative();
      animatePanel(document.querySelector(".mission-narrative-panel"));
    }
  });
  nextNarrativeButton.addEventListener("click", function () {
    const pageCount = narratives[getLanguage()][activeNarrative].pages.length;
    if (activeNarrativePage < pageCount - 1) {
      activeNarrativePage++;
      renderNarrative();
      animatePanel(document.querySelector(".mission-narrative-panel"));
    }
  });
  document.querySelectorAll("[data-year]").forEach(function (button) {
    button.addEventListener("click", function () {
      activePlan = Number(button.dataset.year);
      renderPlan();
      animatePanel(document.querySelector(".mission-plan-panel"));
    });
  });

  let stageObserver = null;
  if ("IntersectionObserver" in window) {
    stageObserver = new IntersectionObserver(
      function (entries) {
        if (
          window.matchMedia("(min-width: 1024px) and (min-height: 700px)")
            .matches
        )
          return;
        const visibleStages = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (first, second) {
            return second.intersectionRatio - first.intersectionRatio;
          });
        if (visibleStages.length) {
          const nextActiveStage = Number(
            visibleStages[0].target.id.replace("mission-stage-", ""),
          );
          if (nextActiveStage !== activeStage) {
            activeStage = nextActiveStage;
            updateStageSelection();
          }
        }
      },
      { rootMargin: "-34% 0px -42% 0px", threshold: [0, 0.2, 0.5] },
    );
  }

  let stageScrollFrame = 0;
  function updateStageFromScroll() {
    if (
      !window.matchMedia("(min-width: 1024px) and (min-height: 700px)")
        .matches ||
      stageScrollFrame
    )
      return;
    stageScrollFrame = window.requestAnimationFrame(function () {
      stageScrollFrame = 0;
      let nextActiveStage = 0;
      stageSnapPoints.forEach(function (point, index) {
        if (point.getBoundingClientRect().top <= 1) nextActiveStage = index;
      });
      if (nextActiveStage !== activeStage) {
        activeStage = nextActiveStage;
        updateStageSelection();
      }
    });
  }

  window.addEventListener("scroll", updateStageFromScroll, { passive: true });
  window.addEventListener("resize", function () {
    updateStageSelection();
    updateStageFromScroll();
  });
  const refreshMissionPage = function () {
    renderNarrative();
    renderStage();
    renderPlan();
  };
  onLanguageChange(refreshMissionPage);
  refreshMissionPage();
  updateStageFromScroll();
}
