import { initI18n } from "./js/core/i18n.js";
import { initNavigation } from "./js/core/navigation.js";
import { initReveal } from "./js/core/reveal.js";

const pageModules = Object.freeze({
  home: () => import("./js/pages/home.js"),
  campaigns: () => import("./js/pages/campaigns.js"),
  campaignDetails: () => import("./js/pages/campaign-details.js"),
  donate: () => import("./js/pages/donate.js"),
  campaignCreation: () => import("./js/pages/start-joyfund.js"),
  shareDrink: () => import("./js/pages/start-joyfund.js"),
  mission: () => import("./js/pages/mission.js"),
  help: () => import("./js/pages/help.js"),
});

const pageInitializers = Object.freeze({
  home: "initHome",
  campaigns: "initCampaigns",
  campaignDetails: "initCampaignDetails",
  donate: "initDonate",
  campaignCreation: "initCampaignCreation",
  shareDrink: "initShareDrink",
  mission: "initMission",
  help: "initHelp",
});

let initialization;

function initializeApp() {
  if (!initialization) {
    initialization = (async () => {
      initI18n();
      initNavigation();
      initReveal();

      const page = document.body ? document.body.dataset.page : "";
      const loadPage = pageModules[page];
      if (!loadPage) return;

      const pageModule = await loadPage();
      pageModule[pageInitializers[page]]();
    })();
  }
  return initialization;
}

initializeApp();
