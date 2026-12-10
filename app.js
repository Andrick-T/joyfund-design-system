(function () {
  const header = document.querySelector("#site-header");
  const menuButton = document.querySelector("#menu-button");
  const mobileMenu = document.querySelector("#mobile-menu");
  const languageButton = document.querySelector("#language-button");
  const footerLanguage = document.querySelector("#footer-language");
  let language = localStorage.getItem("joyfund-language") || "fr";

  const copy = {
    fr: {
      navMission: "Notre mission",
      navCampaigns: "Campagnes",
      navStories: "Histoires",
      navJournal: "Le journal",
      navFaq: "Questions",
      signIn: "Se connecter",
      supportMother: "Soutenir une mère",
      discoverMission: "Découvrir notre mission",
      heroKicker: "Santé maternelle & néonatale · Cameroun",
      heroTitle: "Aucune mère ne devrait affronter seule l’accouchement.",
      heroLede:
        "Ensemble, nous pouvons aider les mamans à surmonter les obstacles financiers et pratiques qui les séparent des soins essentiels.",
      signature: "Your Joy Saves Lives.",
      verifiedSupport: "Soutien vérifié",
      verifiedDetail: "Besoin confirmé auprès des structures partenaires",
      missionKicker: "Chaque femme enceinte mérite des soins appropriés.",
      missionTitle:
        "La vie d'une femme enceinte ne devrait pas dépendre de sa situation financière.",
      missionLede:
        "La grossesse porte la joie, mais aussi de l'incertitude. Elle appelle a des décisions pragmatiques. Lorsqu’à cela s’ajoutent les contraintes financières ou l'acces aux soins, la joie de la grossesse peut se changer en stresse. Joyfund est conçu pour aider les femmes enceintes en mobilisant les communautés locales pour repondre à ces défis.",
      missionPoint1: "Un besoin est identifié",
      missionPoint2: "Une communauté répond",
      missionPoint3: "Les soins deviennent accessibles",
      illustrativePhoto: "Photographie illustrative pour le prototype",
      journeyKicker: "Comment JoyFund fonctionne",
      journeyTitle: "De la générosité aux soins essentiels.",
      stage1Label: "Identifier",
      stage1Title: "Un besoin devient visible",
      stage1Text:
        "Les acteurs sociaux aident à évaluer l’éligibilité et à comprendre la barrière aux soins.",
      stage2Label: "Vérifier",
      stage2Title: "Le coût des soins est confirmé",
      stage2Text:
        "Les besoins pertinents sont vérifiés auprès des établissements partenaires.",
      stage3Label: "Mobiliser",
      stage3Title: "Les personnes donnent ensemble",
      stage3Text: "Famille, amis et communautés soutiennent un besoin précis.",
      stage4Label: "Payer",
      stage4Title: "Le soutien arrive au prestataire",
      stage4Text:
        "Lorsque applicable, les coûts approuvés sont payés directement au prestataire.",
      campaignKicker: "Rendre les soins possibles",
      campaignTitle: "Soutenez un besoin.<br>Suivez son parcours.",
      viewCampaigns: "Voir toutes les campagnes",
      prototypeCampaign: "Campagne illustrative",
      campaignMeta: "Yaoundé · Soins maternels · 6 besoins",
      campaignName:
        "Des soins plus sûrs pour six mamans au cours des premières semaines",
      campaignText:
        "Cette campagne prototype rassemble le suivi prénatal, les déplacements vers la maternité et le coût de soins postnatals essentiels.",
      raised: "Montant illustratif collecté",
      target: "Objectif illustratif",
      supportThisNeed: "Soutenir ce besoin",
      campaignTile1Location: "Bafoussam · Suivi familial",
      campaignTile1Title:
        "Équipement essentiel pour des consultations plus sûres",
      campaignTile2Location: "Douala · Accès au dernier kilomètre",
      campaignTile2Title: "Transport pour des soins maternels spécialisés",
      illustrative: "Illustratif",
      createKicker: "Créer un JoyFund",
      createTitle: "Transformez un moment précieux en soin collectif.",
      createText:
        "Un anniversaire, un mariage, une réunion communautaire ou un jalon personnel peuvent devenir une occasion de mobiliser autour de la santé maternelle.",
      createStep1: "Choisissez un moment significatif",
      createStep2: "Invitez votre famille et votre réseau",
      createStep3: "Rapprochez le soutien des soins",
      createAction: "Créer un JoyFund",
      communityKicker: "La solidarité est collective",
      communityTitle: "Un cercle. Plusieurs façons de prendre soin.",
      communityRole1: "Donateurs",
      communityText1: "Apportent un soutien financier à un besoin vérifié.",
      communityRole2: "Acteurs de terrain",
      communityText2: "Aident à identifier les besoins et suivent le parcours.",
      communityRole3: "Structures de soins",
      communityText3: "Vérifient les coûts essentiels et dispensent les soins.",
      trustKicker: "Donner en confiance",
      trustTitle: "La confiance est intégrée au parcours.",
      trustIntro:
        "JoyFund est conçu autour de contrôles clairs, d’une utilisation responsable du soutien et de relations directes avec les prestataires de soins lorsque cela s’applique.",
      trust1: "Les besoins sont évalués",
      trust2: "Les coûts sont vérifiés",
      trust3: "Les fonds soutiennent les soins, pas les espèces",
      trust4: "Les paiements sont documentés",
      trustQuote:
        "Il ne s’agit pas seulement de collecter du soutien. Il s’agit de le rendre utile, vérifié et traçable.",
      impactKicker: "Chaque contribution compte",
      impactTitle:
        "L’impact n’est pas un slogan. C’est une chaîne de responsabilité.",
      impact1Title: "Besoin documenté",
      impact1Text: "Comprendre la barrière qui empêche l’accès aux soins.",
      impact2Title: "Coût vérifié",
      impact2Text: "Confirmer la dépense de santé auprès de la structure.",
      impact3Title: "Paiement responsable",
      impact3Text: "Orienter le soutien vers un prestataire participant.",
      impact4Title: "Suivi",
      impact4Text:
        "Tracer le soutien et comprendre les possibilités du modèle.",
      impactNote:
        "Ce prototype ne présente aucun total d’impact vérifié ni aucun résultat bénéficiaire.",
      storiesKicker: "Des histoires qui nous touchent",
      storiesTitle: "Derrière chaque soutien, un moment humain.",
      storiesIntro:
        "Les récits de ce prototype sont illustratifs. Ils montrent le ton des prochaines histoires autorisées, sans représenter de vraies personnes ou de vrais résultats.",
      story1Meta: "Histoire illustrative · Accès aux soins",
      story1Title:
        "Un trajet plus court entre le domicile et une structure de santé",
      readStory: "Lire l’histoire →",
      story2Meta: "Histoire illustrative · Communauté",
      story2Title:
        "Quand un cercle local transforme l’attention en engagement partagé",
      articlesKicker: "Connaissances, perspectives & actualités",
      articlesTitle: "Le journal JoyFund",
      articleMeta: "Concept éditorial illustratif · Santé maternelle",
      articleTitle:
        "Pourquoi l’accès aux soins dépend aussi du coût, de la distance et de la confiance",
      articleText:
        "Comprendre les obstacles pratiques qui peuvent influencer le parcours d’une mère vers les services essentiels, et pourquoi vérification et suivi sont importants.",
      readArticle: "Lire l’article",
      recentUpdates: "Concepts éditoriaux",
      asideCategory1: "Concept éditorial · Modèle",
      asideTitle1:
        "Comment le paiement direct aux prestataires renforce la responsabilité",
      asideCategory2: "Concept éditorial · Communauté",
      asideTitle2:
        "Les célébrations qui deviennent des occasions de prendre soin",
      asideCategory3: "Concept éditorial · Conseils",
      asideTitle3: "Ce qu’il faut savoir avant de soutenir une campagne",
      faqKicker: "Les questions qui comptent",
      faqTitle: "Des réponses claires avant de commencer.",
      faqIntro:
        "Tout ce qu’il faut comprendre avant de soutenir ou créer un JoyFund.",
      faq1Question: "Qui peut recevoir le soutien de JoyFund ?",
      faq1Answer:
        "JoyFund accompagne principalement les femmes enceintes vulnérables et les nouveau-nés confrontés à des barrières financières ou d’accès vérifiées, selon l’éligibilité et les ressources disponibles.",
      faq2Question: "Comment les coûts de santé sont-ils vérifiés ?",
      faq2Answer:
        "Les coûts concernés doivent être confirmés auprès des établissements de santé partenaires avant l’utilisation du soutien. Les exigences varient selon les soins.",
      faq3Question: "Faut-il un compte pour faire un don ?",
      faq3Answer:
        "Non. Le parcours invité permet de contribuer sans créer de compte. La création de compte reste facultative.",
      faq4Question: "Puis-je créer un JoyFund pour une célébration ?",
      faq4Answer:
        "Oui, le modèle vise à permettre aux proches et aux communautés de se mobiliser autour de moments importants. Les capacités de création restent à confirmer.",
      faq5Question: "Les paiements sont-ils remis aux familles ?",
      faq5Answer:
        "Non. Le modèle prévoit un soutien vers les prestataires participants pour des coûts de santé vérifiés, lorsque applicable. Il ne remplace pas les soins par des espèces.",
      finalKicker: "Votre joie peut devenir l’espoir de quelqu’un",
      finalTitle: "Soutenez une mère. Rapprochez les soins.",
      finalText:
        "Votre prochaine contribution peut soutenir un besoin identifié, vérifié et préparé pour les soins.",
      footerTagline:
        "La solidarité communautaire au service de la santé maternelle et néonatale au Cameroun.",
      prototypeNotice:
        "Interface prototype · Campagnes et paiements illustratifs.",
      footerDiscover: "Découvrir",
      footerHow: "Comment ça marche",
      footerImpact: "Modèle d’impact",
      footerParticipate: "Participer",
      footerGiving: "Don responsable",
      footerAbout: "À propos",
      footerFacilities: "Structures partenaires",
      footerContact: "Nous contacter",
      footerInformation: "Informations",
      privacy: "Confidentialité",
      terms: "Conditions d’utilisation",
      paymentSafety: "Sécurité des paiements",
      footerRights: "Tous droits réservés · Prototype",
    },
    en: {
      navMission: "Our mission",
      navCampaigns: "Campaigns",
      navStories: "Stories",
      navJournal: "The journal",
      navFaq: "Questions",
      signIn: "Sign in",
      supportMother: "Support a Mother",
      discoverMission: "Discover Our Mission",
      heroKicker: "Maternal & newborn health · Cameroon",
      heroTitle: "No mother should face childbirth alone.",
      heroLede:
        "Together, we can help mothers overcome the financial and access barriers that stand between them and essential care.",
      signature: "Your Joy Saves Lives.",
      verifiedSupport: "Verified support",
      verifiedDetail: "Needs confirmed with partner facilities",
      missionKicker: "Every pregnant woman deserves proper care.",
      missionTitle:
        "A pregnant woman's life shouldn't be at risk due to lack of access to care.",
      missionLede:
        "Pregnancy brings joy, but also uncertainty as well as the need for practical decisions. When financial pressure or access to care is added, the joy of pregnancy can become a source of stress and risk. JoyFund is designed to help pregnant women by working with local communities to respond to these challenges.",
      missionPoint1: "A need is identified",
      missionPoint2: "A community responds",
      missionPoint3: "Care becomes accessible",
      illustrativePhoto: "Illustrative prototype photography",
      journeyKicker: "How JoyFund works",
      journeyTitle: "From generosity to essential care.",
      stage1Label: "Identify",
      stage1Title: "A need becomes visible",
      stage1Text:
        "Social workers help assess eligibility and understand the barrier to care.",
      stage2Label: "Verify",
      stage2Title: "The healthcare cost is confirmed",
      stage2Text: "Relevant needs are checked with participating facilities.",
      stage3Label: "Mobilise",
      stage3Title: "People contribute together",
      stage3Text: "Family, friends and communities support a specific need.",
      stage4Label: "Pay",
      stage4Title: "Support reaches the provider",
      stage4Text:
        "Approved costs are paid directly to the care provider where applicable.",
      campaignKicker: "Make care possible",
      campaignTitle: "Support a need.<br>Follow the journey.",
      viewCampaigns: "View all campaigns",
      prototypeCampaign: "Illustrative campaign",
      campaignMeta: "Yaoundé · Maternal care · 6 needs",
      campaignName: "Safer care for six mothers in the first weeks",
      campaignText:
        "This prototype campaign brings together antenatal follow-up, maternity travel and the cost of essential postpartum care.",
      raised: "Illustrative amount raised",
      target: "Illustrative target",
      supportThisNeed: "Support this need",
      campaignTile1Location: "Bafoussam · Family follow-up",
      campaignTile1Title: "Essential equipment for safer consultations",
      campaignTile2Location: "Douala · Last-mile access",
      campaignTile2Title: "Transport for specialised maternal care",
      illustrative: "Illustrative",
      createKicker: "Create a JoyFund",
      createTitle: "Turn a meaningful moment into collective care.",
      createText:
        "A birthday, wedding, community gathering or personal milestone can become an opportunity to rally people around maternal and newborn care.",
      createStep1: "Choose a meaningful occasion",
      createStep2: "Invite your family and network",
      createStep3: "Bring support closer to care",
      createAction: "Create a JoyFund",
      communityKicker: "Care is a collective effort",
      communityTitle: "One circle. Many ways to care.",
      communityRole1: "Donors",
      communityText1: "Bring financial support to a verified need.",
      communityRole2: "Frontline participants",
      communityText2: "Help identify needs and stay close to the journey.",
      communityRole3: "Care facilities",
      communityText3: "Verify essential costs and provide care.",
      trustKicker: "Giving with confidence",
      trustTitle: "Trust is built into the journey.",
      trustIntro:
        "JoyFund is designed around clear checks, responsible use of support and direct relationships with healthcare providers where applicable.",
      trust1: "Needs are assessed",
      trust2: "Costs are verified",
      trust3: "Funds support care, not cash",
      trust4: "Payments are documented",
      trustQuote:
        "The point is not simply to collect support. It is to make the support useful, verified and traceable.",
      impactKicker: "Every contribution matters",
      impactTitle: "Impact is not a headline. It is a chain of responsibility.",
      impact1Title: "Documented need",
      impact1Text: "Understand what barrier is preventing access to care.",
      impact2Title: "Verified cost",
      impact2Text: "Confirm the relevant healthcare expense with the facility.",
      impact3Title: "Responsible payment",
      impact3Text:
        "Direct support to a participating provider where applicable.",
      impact4Title: "Follow-up",
      impact4Text: "Trace the support and learn what the model makes possible.",
      impactNote:
        "This prototype does not present verified impact totals or beneficiary outcomes.",
      storiesKicker: "Stories that move us",
      storiesTitle: "Behind every contribution, a human moment.",
      storiesIntro:
        "Storytelling in this prototype is illustrative. It shows the tone of future authorised narratives, not real people or outcomes.",
      story1Meta: "Illustrative story · Access to care",
      story1Title: "A shorter journey between home and a health facility",
      readStory: "Read the story →",
      story2Meta: "Illustrative story · Community",
      story2Title: "How a local circle turns care into a shared commitment",
      articlesKicker: "Knowledge, perspectives & updates",
      articlesTitle: "The JoyFund journal",
      articleMeta: "Illustrative editorial concept · Maternal health",
      articleTitle:
        "Why access to care is also a question of cost, distance and trust",
      articleText:
        "Understanding the practical barriers that can shape a mother's path to essential services, and why verification and follow-up matter.",
      readArticle: "Read article",
      recentUpdates: "Editorial concepts",
      asideCategory1: "Editorial concept · Model",
      asideTitle1: "How direct provider payments strengthen accountability",
      asideCategory2: "Editorial concept · Community",
      asideTitle2: "Celebrations that become opportunities for care",
      asideCategory3: "Editorial concept · Guidance",
      asideTitle3: "What to know before supporting a campaign",
      faqKicker: "Questions worth answering",
      faqTitle: "Clear answers before you begin.",
      faqIntro:
        "Everything you need to understand before supporting or creating a JoyFund.",
      faq1Question: "Who can receive JoyFund support?",
      faq1Answer:
        "JoyFund focuses on vulnerable pregnant women and newborns facing verified financial or access barriers, subject to eligibility and available resources.",
      faq2Question: "How are healthcare costs verified?",
      faq2Answer:
        "Relevant costs are intended to be confirmed with participating healthcare facilities before support is used. Verification requirements vary by care need and provider.",
      faq3Question: "Is an account required to donate?",
      faq3Answer:
        "No. A public guest donation journey should allow a visitor to contribute without creating an account. Account creation remains optional.",
      faq4Question: "Can I create a JoyFund for a celebration?",
      faq4Answer:
        "Yes, the intended model allows family, friends and communities to mobilise support around meaningful moments. Available campaign creation capabilities remain subject to confirmation.",
      faq5Question: "Are payments made to families?",
      faq5Answer:
        "No. The operating model directs support to participating providers for verified healthcare costs where applicable. It does not substitute cash for care.",
      finalKicker: "Your joy can become someone’s hope",
      finalTitle: "Stand with a mother. Move care closer.",
      finalText:
        "Your next contribution can support a need that has been identified, verified and prepared for care.",
      footerTagline:
        "Community-powered support for maternal and newborn health in Cameroon.",
      prototypeNotice:
        "Prototype interface · Campaigns and payment states are illustrative.",
      footerDiscover: "Discover",
      footerHow: "How it works",
      footerImpact: "Impact model",
      footerParticipate: "Participate",
      footerGiving: "Giving responsibly",
      footerAbout: "About",
      footerFacilities: "Partner facilities",
      footerContact: "Contact",
      footerInformation: "Information",
      privacy: "Privacy",
      terms: "Terms of use",
      paymentSafety: "Payment safety",
      footerRights: "All rights reserved · Prototype",
    },
  };

  Object.assign(copy.fr, {
    titleHome: "JoyFund — Votre joie sauve des vies",
    titleMission: "JoyFund — Notre mission",
    titleCampaigns: "JoyFund — Campagnes",
    titleStories: "JoyFund — Histoires",
    titleAbout: "JoyFund — À propos",
    titleHelp: "JoyFund — Centre d’aide",
    descriptionHome:
      "JoyFund mobilise la solidarité locale pour l’accès aux soins maternels et néonataux essentiels au Cameroun.",
    descriptionMission:
      "Découvrez la mission de JoyFund et son approche de l’accès aux soins maternels et néonataux.",
    descriptionCampaigns: "Découvrez les campagnes publiques de JoyFund.",
    descriptionStories:
      "Histoires et thèmes éditoriaux autour de l’accès aux soins maternels et néonataux.",
    descriptionAbout:
      "Découvrez l’identité et le modèle envisagé pour JoyFund.",
    descriptionHelp:
      "Trouvez des réponses sur JoyFund, les campagnes et les contributions.",
    skipMain: "Aller au contenu",
    navHome: "Accueil",
    navAbout: "À propos",
    navHelp: "Centre d’aide",
    navPrimaryLabel: "Navigation principale",
    languageSwitch: "Passer à l’anglais",
    menuOpen: "Ouvrir le menu",
    campaignPageKicker: "Découvrir",
    campaignPageTitle: "Des besoins de soins, des réponses collectives.",
    campaignPageIntro:
      "Parcourez des exemples fictifs de campagnes. Les parcours accessibles depuis les cartes sont des démonstrations uniquement : aucun besoin réel ni paiement n’est présenté.",
    campaignPrototypeNotice:
      "Campagnes, montants, statuts et progression illustratifs — aucun besoin réel ni paiement.",
    campaignResultsHeading: "Parcourir les campagnes",
    campaignSearchLabel: "Rechercher une campagne",
    campaignSearchPlaceholder: "Titre ou mots-clés",
    campaignSearchAction: "Rechercher",
    campaignSortLabel: "Trier par",
    campaignSortNewest: "Les plus récentes",
    campaignSortOldest: "Les plus anciennes",
    campaignStatusLabel: "Filtrer par statut",
    statusAll: "Toutes",
    statusActive: "En cours",
    statusUpcoming: "À venir",
    statusCompleted: "Terminées",
    statusPaused: "En pause",
    statusClosed: "Clôturées",
    statusUnavailable: "Indisponibles",
    campaignClearFilters: "Effacer les filtres",
    campaignNoResultsTitle: "Aucune campagne ne correspond à ces critères.",
    campaignNoResultsSearch: "Aucune campagne ne correspond à votre recherche.",
    campaignNoResultsStatus: "Aucune campagne ne correspond à ce statut.",
    campaignNoResultsCombined:
      "Aucune campagne ne correspond à cette recherche et à ce statut.",
    campaignNoResultsGeneral:
      "Aucune campagne publique n’est disponible pour le moment.",
    campaignNoResultsText:
      "Essayez une autre recherche ou choisissez un autre statut.",
    campaignResultCountOne: "{count} exemple de campagne",
    campaignResultCountMany: "{count} exemples de campagnes",
    campaignPaginationLabel: "Pagination des campagnes",
    campaignPrevious: "Précédent",
    campaignNext: "Suivant",
    campaignPageOf: "Page {page} sur {total}",
    campaignDetailPlaceholder:
      "Les cartes actives ouvrent un parcours de don de démonstration. Aucun besoin réel n’est financé et aucun paiement n’est effectué.",
    campaignExample: "Exemple illustratif",
    campaignImageAlt:
      "Photographie illustrative sans lien avec une campagne réelle",
    campaignRaisedLabel: "Montant illustratif collecté",
    campaignGoalLabel: "Objectif illustratif",
    campaignProgressLabel: "Progression illustrative : {progress} %",
    campaignDetailLink: "Détails · aperçu prototype",
    campaignDonationDemo: "Explorer la démo de don",
    demoCamp1Title: "Un accompagnement de santé maternelle plus proche",
    demoCamp1Text:
      "Exemple fictif d’une campagne autour de besoins de suivi et d’accès aux soins.",
    demoCamp1Meta: "Exemple · Santé maternelle",
    demoCamp2Title: "Des consultations prénatales plus accessibles",
    demoCamp2Text:
      "Exemple fictif de soutien destiné à illustrer une campagne de suivi de grossesse.",
    demoCamp2Meta: "Exemple · Suivi prénatal",
    demoCamp3Title: "Faciliter le trajet vers les soins",
    demoCamp3Text:
      "Exemple fictif qui illustre les obstacles pratiques pouvant accompagner un déplacement.",
    demoCamp3Meta: "Exemple · Accès aux soins",
    demoCamp4Title: "Un équipement de consultation à prévoir",
    demoCamp4Text:
      "Exemple fictif d’un besoin qui pourrait être présenté avant le début d’une campagne.",
    demoCamp4Meta: "Exemple · Équipement",
    demoCamp5Title: "Un appui de santé communautaire",
    demoCamp5Text:
      "Exemple fictif utilisé pour montrer un statut de campagne terminé dans cette maquette.",
    demoCamp5Meta: "Exemple · Communauté",
    demoCamp6Title: "Un accès aux soins à réexaminer",
    demoCamp6Text:
      "Exemple fictif qui illustre un statut de pause; il ne représente aucune campagne réelle.",
    demoCamp6Meta: "Exemple · Soins maternels",
    campaignStatusActive: "En cours · exemple",
    campaignStatusUpcoming: "À venir · exemple",
    campaignStatusCompleted: "Terminée · exemple",
    campaignStatusPaused: "En pause · exemple",
    campaignStatusClosed: "Clôturée · exemple",
    campaignStatusUnavailable: "Indisponible · exemple",
    missionHeroTitle: "Aucune mère ne devrait affronter seule l’accouchement.",
    missionHeroIntro:
      "JoyFund rapproche la solidarité communautaire des soins maternels et néonataux essentiels, en aidant à lever les obstacles financiers et pratiques.",
    missionHeroImageAlt: "Photographie illustrative d’une femme enceinte",
    missionExploreHow: "Découvrir comment",
    missionProblemKicker: "Les obstacles, parfois invisibles",
    missionProblemTitle: "Un soin nécessaire peut rester hors de portée.",
    missionProblemText:
      "Pour une femme enceinte en situation de vulnérabilité, le prix d’une consultation, d’examens ou de soins à la naissance peut peser lourd. Le trajet jusqu’à une structure adaptée ajoute parfois un coût, du temps et une difficulté de plus — surtout lorsque les soins appropriés sont éloignés. Ces obstacles financiers et pratiques peuvent retarder l’accès à une prise en charge maternelle ou néonatale essentielle. Un soutien communautaire, mobilisé autour de besoins et de coûts vérifiés, peut aider à rapprocher les familles des soins. La dignité, la confidentialité et le choix d’un établissement adapté restent essentiels.",
    missionProblemNote:
      "Les situations varient. Cette photographie est illustrative et ne représente pas une bénéficiaire JoyFund.",
    missionProblemImageAlt:
      "Photographie illustrative de solidarité communautaire",
    missionProblemTagsLabel: "Obstacles pris en compte",
    missionProblemTagCosts: "Coût des soins",
    missionProblemTagTransport: "Transport",
    missionProblemTagAccess: "Accès aux structures",
    missionNarrativeKicker: "Une intention, plusieurs convictions",
    missionNarrativeTitle: "Pourquoi nous existons",
    missionNarrativeIntro:
      "Explorez les idées derrière JoyFund : une réponse ancrée dans la dignité, la proximité et la responsabilité.",
    missionNarrativeTabsLabel: "Choisir un récit",
    missionNarrativeTabOrigin: "Origine de l’idée",
    missionNarrativeTabWhy: "Pourquoi cela compte",
    missionNarrativeTabHow: "Comment nous agissons",
    missionPrevious: "Précédent",
    missionNext: "Suivant",
    missionPreviousPage: "Page précédente du récit",
    missionNextPage: "Page suivante du récit",
    missionProgressLabel: "Progression du récit",
    missionNarrativeProgressBar: "Progression des pages du récit",
    missionJourneyProgressBar: "Progression de la mission",
    missionPlanProgressBar: "Progression du plan triennal",
    missionJourneyKicker: "Une solidarité qui devient un parcours de soins",
    missionJourneyTitle: "Notre mission, notre vision",
    missionStageNavigationLabel: "Étapes de la mission",
    missionGrowthKicker: "Un cap à construire ensemble",
    missionGrowthTitle: "Notre plan de croissance sur trois ans, 2026–2028",
    missionGrowthIntro:
      "Les orientations ci-dessous sont des exemples de travail, à valider — pas des engagements approuvés.",
    missionPlanDisclaimer:
      "Contenu illustratif pour le prototype · Les priorités officielles restent à confirmer.",
    missionYearTabsLabel: "Choisir une année",
    missionPlanPriorities: "Pistes à examiner",
    missionValuesKicker: "Les principes qui nous guident",
    missionValuesTitle: "La façon de faire compte autant que le but.",
    missionValuesNote:
      "Ces principes s’inspirent des fondations d’expérience du produit. Les valeurs officielles de l’organisation restent à valider.",
    missionValueDignity: "Dignité",
    missionValueDignityText:
      "Parler des besoins sans réduire une personne à sa situation, et protéger sa vie privée.",
    missionValueClarity: "Clarté",
    missionValueClarityText:
      "Distinguer les besoins vérifiés, les intentions et les exemples illustratifs.",
    missionValueResponsibility: "Responsabilité",
    missionValueResponsibilityText:
      "Orienter, lorsque cela s’applique, le soutien vers les prestataires pour des coûts de soins vérifiés.",
    missionValueCommunity: "Solidarité",
    missionValueCommunityText:
      "Rendre possible une réponse collective, sans pression ni promesse de résultat.",
    missionTeamImageAlt: "Photographie illustrative d’une équipe en discussion",
    missionTeamKicker: "Les personnes derrière la mission",
    missionTeamTitle: "Un engagement humain, à raconter avec justesse.",
    missionTeamText:
      "Les profils de l’équipe et les coordonnées autorisées ne sont pas encore documentés dans le projet. Nous les publierons ici après vérification et accord de chaque personne.",
    missionTeamPlaceholder: "Aucun profil publié pour le moment.",
    missionInvitationKicker: "La solidarité prend forme ensemble",
    missionInvitationTitle:
      "Un avenir plus sûr commence par un geste collectif.",
    missionInvitationAction: "Explorer les campagnes",
    missionPageKicker: "Notre mission",
    storiesPageKicker: "Histoires & perspectives",
    storiesPageTitle: "Comprendre les réalités derrière l’accès aux soins.",
    storiesPageIntro:
      "Cette page prépare un espace éditorial pour des récits publiés avec autorisation. Les contenus présentés ici sont des concepts illustratifs, pas des témoignages.",
    storiesImageAlt: "Photographie illustrative d’un moment de soutien humain",
    storyConceptMeta: "Concept éditorial illustratif · Accès aux soins",
    storyConceptTitle:
      "Le chemin vers les soins commence parfois avant la consultation.",
    storyConceptText:
      "Un déplacement, le temps nécessaire et les coûts pratiques peuvent faire partie du parcours vers une structure de santé. Ce texte décrit un thème général; il ne raconte pas l’expérience d’une personne réelle.",
    storyDisclaimer:
      "Aucun témoignage, résultat de campagne ou parcours de bénéficiaire réel n’est présenté dans ce prototype.",
    storyExplore: "Explorer un autre thème",
    storyThemesKicker: "Thèmes à explorer",
    storyThemesTitle: "Des récits à publier avec soin.",
    storyCommunityMeta: "Concept éditorial illustratif · Communauté",
    storyCommunityTitle:
      "Quand un moment partagé devient une occasion de solidarité.",
    storyCommunityText:
      "Le modèle JoyFund envisage que des proches puissent se mobiliser autour d’un besoin identifié. Cet exemple est une piste de contenu, pas une campagne réelle ni la description d’un résultat.",
    storyResponsibilityMeta: "Perspective illustrative · Confiance",
    storyResponsibilityTitle:
      "Rendre visible ce qui est confirmé — et ce qui ne l’est pas.",
    storyResponsibilityText:
      "Un futur récit pourra expliquer comment la vérification et le suivi contribuent à une expérience plus compréhensible, sans révéler d’informations sensibles.",
    storiesCtaKicker: "À lire ensuite",
    storiesCtaTitle: "Découvrez l’approche qui guide JoyFund.",
    aboutPageKicker: "À propos de JoyFund",
    aboutPageTitle:
      "Une initiative communautaire tournée vers la santé maternelle et néonatale.",
    aboutPageIntro:
      "JoyFund imagine une manière plus lisible de rapprocher le soutien communautaire des besoins de soins essentiels au Cameroun.",
    aboutPrototypeNotice:
      "Cette page décrit le modèle envisagé dans le prototype; elle ne confirme pas une organisation ou des services actuellement opérationnels.",
    aboutIdentityKicker: "Notre identité",
    aboutIdentityTitle:
      "Un projet défini par sa finalité et la façon de l’aborder.",
    aboutIdentityText:
      "Le prototype présente JoyFund comme un modèle de mobilisation publique autour de besoins de santé maternelle et néonatale. Il distingue la découverte des campagnes, l’information sur les besoins et les parcours de contribution qui restent à valider.",
    aboutIdentityNote:
      "Aucune date de fondation, équipe, personnalité, structure partenaire, accréditation ou réalisation institutionnelle n’est publiée ici faute d’information approuvée.",
    aboutModelKicker: "Le modèle envisagé",
    aboutModelTitle:
      "Un parcours qui place la clarté et la responsabilité au premier plan.",
    aboutModel1:
      "Présenter le contexte nécessaire sans exposer de renseignements personnels ou médicaux sensibles.",
    aboutModel2:
      "Le modèle prévoit une vérification des coûts auprès des prestataires concernés avant l’utilisation du soutien.",
    aboutModel3:
      "Les campagnes publiques sont conçues pour permettre une participation sans obligation de créer un compte.",
    aboutModel4:
      "Lorsque le modèle s’applique, le soutien est destiné aux prestataires pour des coûts vérifiés; ce prototype ne traite aucune transaction.",
    aboutEcosystemKicker: "Un écosystème de rôles",
    aboutEcosystemTitle:
      "La collaboration est une intention, pas une liste de partenaires confirmés.",
    aboutEcosystemText:
      "Le modèle décrit des rôles possibles pour les communautés, les intervenants de terrain et les structures de soins. Il ne confirme aucune relation institutionnelle existante.",
    aboutRole1: "Peuvent contribuer à un besoin présenté et vérifié.",
    aboutRole2:
      "Peuvent contribuer à identifier les besoins et à suivre leur parcours.",
    aboutRole3: "Peuvent confirmer les coûts concernés et fournir les soins.",
    aboutCtaKicker: "Continuer à découvrir",
    aboutCtaTitle:
      "Comprendre pourquoi l’accès aux soins est au cœur de JoyFund.",
    helpPageKicker: "Centre d’aide",
    helpPageTitle: "Des réponses simples pour mieux comprendre JoyFund.",
    helpPageIntro:
      "Recherchez une question ou parcourez les réponses sur les campagnes, les contributions et le modèle JoyFund.",
    helpSearchLabel: "Rechercher dans les réponses",
    helpSearchPlaceholder: "Saisissez un mot-clé ou une question",
    helpCategoryJoyFund: "À propos de JoyFund",
    helpCategoryContributions: "Contributions et paiements",
    helpCategoryCampaigns: "Campagnes et participation",
    helpQWhatIsJoyFund: "JoyFund est-il déjà un service opérationnel ?",
    helpAWhatIsJoyFund:
      "Cette interface est un prototype. Elle ne confirme pas que des campagnes, des services de soutien ou des paiements sont actuellement opérationnels.",
    helpQConfirmation: "Comment savoir si une contribution a été confirmée ?",
    helpAConfirmation:
      "Ce prototype ne traite aucun paiement. Dans un parcours réel, un état de confirmation ne devrait être affiché qu’après une réponse confirmée du prestataire de paiement.",
    helpQRecurring: "Les contributions récurrentes sont-elles disponibles ?",
    helpARecurring:
      "La disponibilité, la fréquence et les conditions des contributions récurrentes restent à valider. Aucune inscription ou facturation récurrente n’est possible dans ce prototype.",
    helpQCampaigns: "Les campagnes affichées sont-elles réelles ?",
    helpACampaigns:
      "Non. Les titres, images, montants, statuts et progressions de cette maquette sont illustratifs; ils ne représentent pas des besoins ou résultats vérifiés.",
    helpQDetails: "Où trouver les détails d’une campagne ?",
    helpADetails:
      "Les pages de détail des campagnes ne sont pas incluses dans cette étape du prototype. La liste publique sert uniquement à montrer la structure de découverte.",
    helpNoResults:
      "Aucune réponse ne correspond à votre recherche. Essayez un autre mot-clé.",
    helpContactKicker: "Besoin d’aide supplémentaire ?",
    helpContactTitle:
      "Les coordonnées de soutien seront publiées après validation.",
    helpContactText:
      "Aucune adresse e-mail, numéro de téléphone, horaire ou canal d’assistance n’a été confirmé pour ce prototype. Nous n’affichons donc pas de coordonnées non vérifiées.",
  });

  Object.assign(copy.en, {
    titleHome: "JoyFund — Your Joy Saves Lives",
    titleMission: "JoyFund — Our mission",
    titleCampaigns: "JoyFund — Campaigns",
    titleStories: "JoyFund — Stories",
    titleAbout: "JoyFund — About",
    titleHelp: "JoyFund — Help Center",
    descriptionHome:
      "JoyFund brings local solidarity together to support access to essential maternal and newborn care in Cameroon.",
    descriptionMission:
      "Learn about JoyFund’s mission and its approach to access to maternal and newborn care.",
    descriptionCampaigns: "Explore JoyFund’s public campaigns.",
    descriptionStories:
      "Stories and editorial themes about access to maternal and newborn care.",
    descriptionAbout: "Learn about JoyFund’s identity and intended model.",
    descriptionHelp: "Find answers about JoyFund, campaigns and contributions.",
    skipMain: "Skip to content",
    navHome: "Home",
    navAbout: "About JoyFund",
    navHelp: "Help Center",
    navPrimaryLabel: "Primary navigation",
    languageSwitch: "Switch to French",
    menuOpen: "Open menu",
    campaignPageKicker: "Discover",
    campaignPageTitle: "Care needs. Community responses.",
    campaignPageIntro:
      "Browse fictional campaign examples. Journeys opened from the cards are demonstrations only: no real need or payment is represented.",
    campaignPrototypeNotice:
      "Campaigns, amounts, statuses and progress are illustrative — no real needs or payments.",
    campaignResultsHeading: "Browse campaigns",
    campaignSearchLabel: "Search campaigns",
    campaignSearchPlaceholder: "Title or keywords",
    campaignSearchAction: "Search",
    campaignSortLabel: "Sort by",
    campaignSortNewest: "Newest first",
    campaignSortOldest: "Oldest first",
    campaignStatusLabel: "Filter by status",
    statusAll: "All",
    statusActive: "Active",
    statusUpcoming: "Upcoming",
    statusCompleted: "Completed",
    statusPaused: "Paused",
    statusClosed: "Closed",
    statusUnavailable: "Unavailable",
    campaignClearFilters: "Clear filters",
    campaignNoResultsTitle: "No campaigns match these criteria.",
    campaignNoResultsSearch: "No campaigns match your search.",
    campaignNoResultsStatus: "No campaigns match this status.",
    campaignNoResultsCombined: "No campaigns match this search and status.",
    campaignNoResultsGeneral:
      "There are no public campaigns available right now.",
    campaignNoResultsText: "Try another search or choose a different status.",
    campaignResultCountOne: "{count} illustrative campaign",
    campaignResultCountMany: "{count} illustrative campaigns",
    campaignPaginationLabel: "Campaign pagination",
    campaignPrevious: "Previous",
    campaignNext: "Next",
    campaignPageOf: "Page {page} of {total}",
    campaignDetailPlaceholder:
      "Active cards open a donation-flow demonstration. No real need is funded and no payment is processed.",
    campaignExample: "Illustrative example",
    campaignImageAlt: "Illustrative photograph unrelated to a real campaign",
    campaignRaisedLabel: "Illustrative amount raised",
    campaignGoalLabel: "Illustrative target",
    campaignProgressLabel: "Illustrative progress: {progress}%",
    campaignDetailLink: "Details · prototype preview",
    campaignDonationDemo: "Explore donation demo",
    demoCamp1Title: "Bringing maternal care support closer",
    demoCamp1Text:
      "Fictional example of a campaign about follow-up and access to care.",
    demoCamp1Meta: "Example · Maternal care",
    demoCamp2Title: "Making antenatal visits easier to reach",
    demoCamp2Text:
      "Fictional example of support used to illustrate a pregnancy follow-up campaign.",
    demoCamp2Meta: "Example · Antenatal follow-up",
    demoCamp3Title: "Making the journey to care easier",
    demoCamp3Text:
      "Fictional example illustrating practical barriers that may accompany travel.",
    demoCamp3Meta: "Example · Access to care",
    demoCamp4Title: "Planning equipment for consultations",
    demoCamp4Text:
      "Fictional example of a need that could be presented before a campaign begins.",
    demoCamp4Meta: "Example · Equipment",
    demoCamp5Title: "Community health support",
    demoCamp5Text:
      "Fictional example used to show a completed campaign status in this prototype.",
    demoCamp5Meta: "Example · Community",
    demoCamp6Title: "Reviewing access to care",
    demoCamp6Text:
      "Fictional example showing a paused status; it does not represent a real campaign.",
    demoCamp6Meta: "Example · Maternal care",
    campaignStatusActive: "Active · example",
    campaignStatusUpcoming: "Upcoming · example",
    campaignStatusCompleted: "Completed · example",
    campaignStatusPaused: "Paused · example",
    campaignStatusClosed: "Closed · example",
    campaignStatusUnavailable: "Unavailable · example",
    missionHeroTitle: "No mother should face childbirth alone.",
    missionHeroIntro:
      "JoyFund brings community solidarity closer to essential maternal and newborn care by helping address financial and practical barriers.",
    missionHeroImageAlt: "Illustrative photograph of a pregnant woman",
    missionExploreHow: "Discover how",
    missionProblemKicker: "The barriers we do not always see",
    missionProblemTitle: "Essential care can remain out of reach.",
    missionProblemText:
      "For a pregnant woman facing vulnerability, the cost of a consultation, tests or care around birth can be significant. Reaching an appropriate facility may add transport costs, time and another practical barrier—especially when suitable care is far away. These financial and last-mile obstacles can delay access to essential maternal or newborn healthcare. Community-powered support, organised around verified needs and costs, can help bring families closer to care. Dignity, privacy and access to an appropriate facility remain essential.",
    missionProblemNote:
      "Needs and journeys vary. This illustrative photograph does not depict a JoyFund beneficiary.",
    missionProblemImageAlt: "Illustrative photograph of community solidarity",
    missionProblemTagsLabel: "Barriers considered",
    missionProblemTagCosts: "Cost of care",
    missionProblemTagTransport: "Transport",
    missionProblemTagAccess: "Facility access",
    missionNarrativeKicker: "One purpose, many convictions",
    missionNarrativeTitle: "Why We Exist",
    missionNarrativeIntro:
      "Explore the thinking behind JoyFund: a response grounded in dignity, proximity and responsibility.",
    missionNarrativeTabsLabel: "Choose a narrative",
    missionNarrativeTabOrigin: "The idea",
    missionNarrativeTabWhy: "Why it matters",
    missionNarrativeTabHow: "How we work",
    missionPrevious: "Previous",
    missionNext: "Next",
    missionPreviousPage: "Previous narrative page",
    missionNextPage: "Next narrative page",
    missionProgressLabel: "Narrative progress",
    missionNarrativeProgressBar: "Narrative page progress",
    missionJourneyProgressBar: "Mission story progress",
    missionPlanProgressBar: "Three-year plan progress",
    missionJourneyKicker: "Turning solidarity into a pathway to care",
    missionJourneyTitle: "Our Mission & Vision",
    missionStageNavigationLabel: "Mission stages",
    missionGrowthKicker: "A direction to shape together",
    missionGrowthTitle: "Our Three-Year Growth Plan, 2026–2028",
    missionGrowthIntro:
      "The directions below are working examples for validation—not approved commitments.",
    missionPlanDisclaimer:
      "Illustrative prototype content · Official priorities are still to be confirmed.",
    missionYearTabsLabel: "Choose a year",
    missionPlanPriorities: "Areas to explore",
    missionValuesKicker: "The principles that guide us",
    missionValuesTitle: "How we work matters as much as what we seek to do.",
    missionValuesNote:
      "These principles draw on the product experience foundations. Official organisational values still require validation.",
    missionValueDignity: "Dignity",
    missionValueDignityText:
      "Describe needs without reducing people to their circumstances, and protect their privacy.",
    missionValueClarity: "Clarity",
    missionValueClarityText:
      "Distinguish verified needs, intentions and illustrative examples.",
    missionValueResponsibility: "Responsibility",
    missionValueResponsibilityText:
      "Where applicable, direct support to providers for verified care costs.",
    missionValueCommunity: "Solidarity",
    missionValueCommunityText:
      "Make collective support possible without pressure or promises of outcomes.",
    missionTeamImageAlt: "Illustrative photograph of a team in discussion",
    missionTeamKicker: "The people behind the mission",
    missionTeamTitle: "A human commitment, told with care.",
    missionTeamText:
      "Team profiles and authorised contact details are not yet documented in the project. We will publish them here after verification and each person’s consent.",
    missionTeamPlaceholder: "No profiles published yet.",
    missionInvitationKicker: "Solidarity takes shape together",
    missionInvitationTitle: "A safer future begins with collective action.",
    missionInvitationAction: "Explore campaigns",
    missionPageKicker: "Our mission",
    storiesPageKicker: "Stories & perspectives",
    storiesPageTitle: "Understand the realities behind access to care.",
    storiesPageIntro:
      "This page prepares an editorial space for stories shared with permission. The content shown here is illustrative, not testimony.",
    storiesImageAlt: "Illustrative photograph of human support",
    storyConceptMeta: "Illustrative editorial concept · Access to care",
    storyConceptTitle: "The journey to care can begin before the appointment.",
    storyConceptText:
      "Travel, time and practical costs can all be part of reaching a health facility. This text describes a general theme; it does not recount a real person’s experience.",
    storyDisclaimer:
      "This prototype presents no real testimony, campaign outcome or beneficiary journey.",
    storyExplore: "Explore another theme",
    storyThemesKicker: "Themes to explore",
    storyThemesTitle: "Stories to share with care.",
    storyCommunityMeta: "Illustrative editorial concept · Community",
    storyCommunityTitle:
      "When a shared moment becomes an opportunity for solidarity.",
    storyCommunityText:
      "The JoyFund model imagines people coming together around an identified need. This is a content concept, not a real campaign or reported outcome.",
    storyResponsibilityMeta: "Illustrative perspective · Trust",
    storyResponsibilityTitle:
      "Making clear what is confirmed — and what is not.",
    storyResponsibilityText:
      "A future story could explain how verification and follow-up may support a clearer experience without revealing sensitive information.",
    storiesCtaKicker: "Continue reading",
    storiesCtaTitle: "Explore the approach that guides JoyFund.",
    aboutPageKicker: "About JoyFund",
    aboutPageTitle:
      "A community-centered initiative focused on maternal and newborn health.",
    aboutPageIntro:
      "JoyFund envisions a clearer way to bring community support closer to essential care needs in Cameroon.",
    aboutPrototypeNotice:
      "This page describes the model envisioned in the prototype; it does not confirm an organization or services currently in operation.",
    aboutIdentityKicker: "Our identity",
    aboutIdentityTitle: "A project defined by its purpose and approach.",
    aboutIdentityText:
      "The prototype presents JoyFund as a model for public support around maternal and newborn health needs. It distinguishes campaign discovery, information about needs, and contribution journeys that remain to be validated.",
    aboutIdentityNote:
      "No founding date, team, individual, partner institution, accreditation or organizational achievement is published here because approved information was not available.",
    aboutModelKicker: "The intended model",
    aboutModelTitle: "A journey that puts clarity and responsibility first.",
    aboutModel1:
      "Present the relevant context without exposing sensitive personal or medical details.",
    aboutModel2:
      "The model anticipates verifying relevant costs with care providers before support is used.",
    aboutModel3:
      "Public campaigns are designed to allow participation without requiring account creation.",
    aboutModel4:
      "Where applicable, support is intended for providers for verified costs; this prototype processes no transactions.",
    aboutEcosystemKicker: "An ecosystem of roles",
    aboutEcosystemTitle:
      "Collaboration is an intention, not a list of confirmed partners.",
    aboutEcosystemText:
      "The model describes possible roles for communities, frontline participants and care facilities. It does not confirm any existing institutional relationship.",
    aboutRole1: "May contribute to a presented and verified need.",
    aboutRole2: "May help identify needs and follow their journey.",
    aboutRole3: "May confirm relevant costs and provide care.",
    aboutCtaKicker: "Keep exploring",
    aboutCtaTitle: "Understand why access to care is at the heart of JoyFund.",
    helpPageKicker: "Help Center",
    helpPageTitle: "Clear answers to help you understand JoyFund.",
    helpPageIntro:
      "Search for a question or browse answers about campaigns, contributions and the JoyFund model.",
    helpSearchLabel: "Search help answers",
    helpSearchPlaceholder: "Enter a keyword or question",
    helpCategoryJoyFund: "About JoyFund",
    helpCategoryContributions: "Contributions and payments",
    helpCategoryCampaigns: "Campaigns and participation",
    helpQWhatIsJoyFund: "Is JoyFund already an operating service?",
    helpAWhatIsJoyFund:
      "This interface is a prototype. It does not confirm that campaigns, support services or payments are currently operating.",
    helpQConfirmation: "How will I know if a contribution is confirmed?",
    helpAConfirmation:
      "This prototype does not process payments. In a live journey, a confirmation state should only appear after the payment provider confirms the transaction.",
    helpQRecurring: "Are recurring contributions available?",
    helpARecurring:
      "The availability, frequency and terms of recurring contributions still need validation. This prototype does not offer recurring enrollment or billing.",
    helpQCampaigns: "Are the campaigns shown real?",
    helpACampaigns:
      "No. The titles, images, amounts, statuses and progress in this prototype are illustrative; they do not represent verified needs or outcomes.",
    helpQDetails: "Where can I find campaign details?",
    helpADetails:
      "Campaign detail pages are not included in this stage of the prototype. The public listing only demonstrates the discovery structure.",
    helpNoResults: "No answers match your search. Try another keyword.",
    helpContactKicker: "Need more help?",
    helpContactTitle:
      "Support contact details will be published after approval.",
    helpContactText:
      "No email address, phone number, hours or support channel has been confirmed for this prototype. We do not display unverified contact details.",
  });

  Object.assign(copy.fr, {
    titleJournal: "JoyFund — Le journal",
    descriptionJournal:
      "Articles et perspectives éditoriales de JoyFund sur l’accès aux soins maternels et néonataux.",
    journalArchiveHeading: "Articles et perspectives",
    journalImageAlt: "Photographie illustrative d’une consultation médicale",
    journalPageKicker: "Le journal JoyFund",
    journalPageTitle:
      "Des connaissances et des perspectives pour rapprocher les soins.",
    journalPageIntro:
      "Le journal rassemble les articles et perspectives publiés par JoyFund. Les sujets présentés ci-dessous sont des concepts éditoriaux illustratifs, pas des articles publiés ni des témoignages.",
    journalConceptLabel: "Concept éditorial illustratif · Santé maternelle",
    journalConceptTitle:
      "Pourquoi l’accès aux soins dépend aussi du coût, de la distance et de la confiance",
    journalConceptText:
      "Un aperçu des obstacles pratiques qui peuvent influencer l’accès aux services essentiels, ainsi que du rôle de la vérification et du suivi dans le modèle envisagé par JoyFund.",
    journalConceptModel: "Concept éditorial illustratif · Modèle",
    journalConceptModelTitle:
      "Comment le paiement direct aux prestataires peut renforcer la responsabilité",
    journalConceptModelText:
      "Une proposition de sujet sur la manière dont des coûts vérifiés et le soutien aux prestataires s’inscrivent dans le modèle envisagé. Le prototype ne traite aucun paiement.",
    journalConceptCommunity: "Concept éditorial illustratif · Communauté",
    journalConceptCommunityTitle:
      "Les célébrations qui deviennent des occasions de prendre soin",
    journalConceptCommunityText:
      "Une piste éditoriale sur la mobilisation des proches autour d’un besoin identifié, sans présenter de campagne ni de résultat réel.",
    journalConceptGuidance: "Concept éditorial illustratif · Conseils",
    journalConceptGuidanceTitle:
      "Ce qu’il faut savoir avant de soutenir une campagne",
    journalConceptGuidanceText:
      "Une proposition de guide pour comprendre les informations affichées et distinguer un exemple de prototype d’un besoin vérifié.",
    journalNotPublished:
      "Ces sujets sont des concepts de prototype. Aucun article n’est actuellement présenté comme publié.",
  });

  Object.assign(copy.en, {
    titleJournal: "JoyFund — Journal",
    descriptionJournal:
      "JoyFund articles and editorial perspectives on access to maternal and newborn care.",
    journalArchiveHeading: "Articles and perspectives",
    journalImageAlt: "Illustrative photograph of a healthcare consultation",
    journalPageKicker: "The JoyFund journal",
    journalPageTitle: "Knowledge and perspectives to bring care closer.",
    journalPageIntro:
      "The journal is the home for articles and perspectives published by JoyFund. The topics below are illustrative editorial concepts, not published articles or testimonials.",
    journalConceptLabel: "Illustrative editorial concept · Maternal health",
    journalConceptTitle:
      "Why access to care is also a question of cost, distance and trust",
    journalConceptText:
      "An introduction to practical barriers that can shape access to essential services, and the role of verification and follow-up in JoyFund’s intended model.",
    journalConceptModel: "Illustrative editorial concept · Model",
    journalConceptModelTitle:
      "How direct provider payments can strengthen accountability",
    journalConceptModelText:
      "A proposed topic on how verified costs and provider support fit the intended model. This prototype does not process payments.",
    journalConceptCommunity: "Illustrative editorial concept · Community",
    journalConceptCommunityTitle:
      "Celebrations that become opportunities for care",
    journalConceptCommunityText:
      "An editorial idea about bringing people together around an identified need, without presenting a real campaign or outcome.",
    journalConceptGuidance: "Illustrative editorial concept · Guidance",
    journalConceptGuidanceTitle: "What to know before supporting a campaign",
    journalConceptGuidanceText:
      "A proposed guide to understanding the information shown and distinguishing a prototype example from a verified need.",
    journalNotPublished:
      "These topics are prototype concepts. No article is currently represented as published.",
  });

  Object.assign(copy.fr, {
    heroDonationCta: "Faire un don",
    heroCampaignCta: "Explorer les campagnes",
    fundraisingKicker: "Trois voies, un même engagement",
    fundraisingTitle: "La solidarité peut prendre plusieurs formes.",
    fundraisingNavLabel: "Modèles de mobilisation",
    celebrationPhotoAlt:
      "Photographie illustrative de personnes réunies en communauté",
    fundraisingIntro:
      "JoyFund explore des façons complémentaires de mobiliser les communautés autour des soins maternels et néonataux. Ces modèles sont présentés ici comme des initiatives en développement, pas comme des résultats déjà obtenus.",
    fundraisingModel01: "Impact Celebration",
    fundraisingModel02: "Impact Sports",
    fundraisingModel03: "Share a Drink",
    fundraisingExplore: "Découvrir le modèle",
    createKicker: "Modèle 01 · Impact Celebration",
    createTitle: "Un moment important peut devenir un élan collectif.",
    createText:
      "Un anniversaire, un mariage, une rencontre communautaire ou une étape personnelle peut inspirer vos proches à soutenir les soins maternels et néonataux.",
    createStep1: "Choisir une occasion qui compte",
    createStep2: "Inviter ses proches à participer",
    createStep3: "Mobiliser un soutien autour des soins",
    celebrationFormHeading: "Préparer un aperçu d’invitation",
    celebrationOccasionLabel: "Nom de l’occasion",
    celebrationOccasionPlaceholder: "Ex. : anniversaire de famille",
    celebrationTypeLabel: "Type d’occasion",
    celebrationTypeBirthday: "Anniversaire",
    celebrationTypeWedding: "Mariage",
    celebrationTypeGathering: "Rencontre communautaire",
    celebrationTypeMilestone: "Étape personnelle",
    celebrationPreviewButton: "Prévisualiser l’invitation",
    celebrationPreviewTitle: "Votre texte d’invitation",
    celebrationInvitationLabel: "Aperçu modifiable",
    celebrationDraftLinkLabel: "Lien de démonstration · non publié",
    celebrationDraftLinkText: "Ouvrir l’aperçu",
    celebrationInviteTemplate:
      "Pour {occasion} ({type}), je souhaite réunir notre entourage afin de soutenir l’accès aux soins maternels et néonataux. Découvrez comment participer à cette initiative communautaire.\n\nAperçu de démonstration non publié : {link}",
    celebrationCopyButton: "Copier le texte",
    celebrationCopySuccess: "Texte copié.",
    celebrationCopyUnavailable:
      "La copie automatique n’est pas disponible. Le texte est sélectionné : copiez-le manuellement.",
    celebrationTrackingNote:
      "Aucune campagne n’est créée ni publiée dans cette maquette. Les contributions et leur suivi nécessitent une campagne active et des données vérifiées.",
    impactSportsKicker: "Modèle 02 · Impact Sports",
    impactSportsTitle: "Faire du mouvement un point de ralliement.",
    impactSportsIntro:
      "Des activités sportives pourraient rassembler des participants autour de la santé maternelle et néonatale. Les formats ci-dessous sont des pistes de planification, pas des événements confirmés.",
    padelTitle: "Padel for Health",
    padelText:
      "Des rencontres de padel envisagées comme un moyen de fédérer des communautés autour de l’accès aux soins.",
    cyclingTitle: "Cyclisme · ambition internationale",
    cyclingDate: "Date envisagée : 3 juin 2027",
    cyclingDuration: "Format envisagé : 3 à 5 jours",
    cyclingAmbition:
      "Ambition de planification : mobiliser des participants dans au moins 60 pays. Cette portée n’est ni confirmée ni atteinte.",
    runningTitle: "Course et marathon",
    runningText:
      "Des formats de course ouverts aux amateurs pourraient offrir un autre point de rencontre et de mobilisation.",
    sportsSupportCta: "Explorer le don de démonstration",
    shareDrinkKicker: "Modèle 03 · Share a Drink",
    shareDrinkTitle: "Un geste ponctuel, répété à son propre rythme.",
    shareDrinkIntro:
      "Share a Drink propose un don ponctuel suggéré d’au moins 500 XAF. Les participants sont encouragés à contribuer au moins une fois par mois, sans abonnement ni prélèvement automatique.",
    shareDrinkMinimumLabel: "Don ponctuel suggéré",
    shareDrinkAmountAria:
      "Montant minimum suggéré pour un don ponctuel : 500 XAF",
    shareDrinkMonthlyLabel: "Un geste par mois, si vous le souhaitez",
    shareDrinkScenarioLabel:
      "Explorez un scénario illustratif, calculé au minimum suggéré de 500 XAF par personne.",
    shareDrinkPeople: "{count} personnes",
    shareDrinkScenarioResult:
      "{count} dons ponctuels de 500 XAF représenteraient {total} XAF au total. Scénario illustratif, pas une collecte réelle.",
    shareDrinkDisclaimer:
      "Aucun montant n’est collecté par cet aperçu. Il ne représente ni un résultat ni une promesse d’impact.",
    shareDrinkCta: "Faire un don ponctuel Share a Drink",
    donationTitle: "Faire un don",
    donationDescription:
      "Parcourez une maquette du parcours de don JoyFund. Aucun paiement réel n’est traité.",
    donationBack: "Retour à JoyFund",
    donationKicker: "Parcours de don · Prototype",
    donationHeading: "Votre geste, en quatre étapes.",
    donationIntro:
      "Aucun compte n’est requis. Les valeurs restent dans votre navigateur et ne sont ni envoyées ni enregistrées. Aucun paiement réel n’est exécuté.",
    donationContextLabel: "Votre destination",
    donationContextGeneral: "Soutien général aux soins maternels et néonataux",
    donationContextCelebration: "Initiative Impact Celebration",
    donationContextSports: "Initiative Impact Sports",
    donationContextDrink: "Initiative Share a Drink",
    donationCelebrationPreview:
      "Aperçu d’invitation « {occasion} » · {type} · non publié",
    donationContextCampaign: "Exemple de campagne · prototype uniquement",
    donationContextUnknownCampaign:
      "Campagne indisponible · exemple non reconnu",
    donationUnavailableHeading: "Cette campagne n’est pas disponible.",
    donationUnavailableBody:
      "L’identifiant de campagne est inconnu ou la campagne n’est pas ouverte dans cette maquette. Aucun don ne peut être simulé dans ce contexte.",
    donationUnavailableUnknown: "Identifiant de campagne non reconnu.",
    donationUnavailableNotOpen: "Cette campagne exemple n’est pas ouverte.",
    donationUnavailableNotOpenBody:
      "Cette campagne illustrative n’accepte pas de dons dans la maquette. Aucun don ne peut être simulé dans ce contexte.",
    donationFooterInformation: "Informations et confidentialité",
    skipToContent: "Aller au contenu",
    donationStep1: "Contribution",
    donationStep2: "Informations",
    donationStep3: "Paiement",
    donationStep4: "État",
    donationStepProgress: "Étape {current} sur {total}",
    donationProgressLabel: "Étapes du don",
    donationFrequencyLegend: "Type de contribution",
    donationAmountLabel: "Montant du don",
    donationAmountHelp:
      "Saisissez un montant en XAF. Aucun montant ne sera débité.",
    donationAmountError: "Saisissez un montant entier valide en XAF.",
    donationDrinkMinimumError:
      "Le montant ponctuel Share a Drink doit être d’au moins 500 XAF.",
    donationOneTime: "Don ponctuel",
    donationWeekly: "Récurrent chaque semaine · démonstration",
    donationWeeklyNote:
      "Les paiements récurrents ne sont pas configurés. Ce choix illustre uniquement l’interface : aucun prélèvement futur ne sera planifié.",
    donationDrinkFrequencyNote:
      "Share a Drink reste un don ponctuel. Aucun abonnement ni prélèvement mensuel n’est proposé.",
    donationNoAccount:
      "Aucun compte ni profil n’est créé. Les valeurs saisies ne sont pas envoyées ni enregistrées.",
    donationContinue: "Continuer",
    donationBackStep: "Retour",
    donationDonorHeading: "Comment souhaitez-vous être associé(e) ?",
    donationDonorIntro:
      "Votre affiliation communautaire et votre choix d’affichage sont indépendants. Vous pouvez sélectionner plusieurs communautés.",
    donationCommunityLegend: "Communauté(s) à associer",
    donationCommunityIndividual: "Individuel / général",
    donationCommunityDiaspora: "Diaspora",
    donationCommunityFaith: "Groupe confessionnel (sans précision)",
    donationCommunityCorporate: "Communauté d’entreprise",
    donationCommunityAlumni: "Communauté d’anciens élèves",
    donationCommunityNone: "Aucune communauté sélectionnée",
    donationVisibilityLegend: "Visibilité publique du nom",
    donationAnonymous: "Rester anonyme",
    donationNamed: "Afficher mon nom",
    donationDisplayName: "Nom à afficher",
    donationDisplayNamePlaceholder: "Votre nom",
    donationDisplayNameHelp:
      "Ce choix de prototype ne publie rien. Un vrai affichage nécessiterait votre consentement et une plateforme active.",
    donationPrivacyNote:
      "L’affiliation est facultative et indépendante du nom public. Aucun détail de religion ni autre donnée sensible n’est demandé; rien n’est publié ni enregistré dans cette maquette.",
    donationPaymentHeading: "Choisir un moyen de paiement de démonstration",
    donationPaymentIntro:
      "Ces options servent uniquement à explorer la maquette. Elles ne confirment pas la disponibilité chez CamPay.",
    donationPaymentMethodLegend: "Moyen de paiement",
    donationPaymentSelectError:
      "Choisissez un moyen de paiement de démonstration pour continuer.",
    donationMethodMtn: "MTN Mobile Money · exemple",
    donationMethodOrange: "Orange Money · exemple",
    donationMethodCard: "Carte bancaire · exemple",
    donationProviderNote:
      "Aucun moyen de paiement n’est connecté. Ne saisissez pas de numéro de téléphone, de carte ou de code secret.",
    donationSummaryHeading: "Récapitulatif",
    donationSummaryAmount: "Montant",
    donationSummaryFrequency: "Fréquence",
    donationSummaryCommunity: "Communauté(s)",
    donationSummaryVisibility: "Affichage",
    donationStartSimulation: "Lancer la simulation",
    donationSimulationLabel:
      "Simulation uniquement · aucun paiement ne sera exécuté.",
    donationOutcomeHeading: "Choisir une réponse fictive du prestataire",
    donationOutcomeIntro:
      "Cette étape ne contacte aucun prestataire. Choisissez un état pour explorer les écrans de la maquette.",
    donationOutcomeSuccess: "Simuler une réponse « réussie »",
    donationOutcomePending: "Simuler une réponse « en attente »",
    donationOutcomeFailure: "Simuler une réponse « échouée »",
    donationOutcomeCancelled: "Simuler une réponse « annulée »",
    donationOutcomeUncertain: "Simuler un résultat incertain",
    donationResultHeading: "État simulé · aucun paiement réel",
    donationResultSuccess:
      "Réponse simulée : réussite. Aucun paiement n’a été exécuté, aucun don n’a été reçu et aucun reçu n’est émis.",
    donationResultPending:
      "Réponse simulée : en attente. Aucun paiement réel n’a été vérifié. Ne relancez pas un paiement réel depuis cette maquette.",
    donationResultFailure:
      "Réponse simulée : échec. Aucun paiement n’a été exécuté. Un nouvel essai n’est montré qu’à titre de démonstration.",
    donationResultCancelled:
      "Réponse simulée : annulation. Aucun paiement n’a été exécuté.",
    donationResultUncertain:
      "Réponse simulée : résultat incertain. Aucun paiement réel n’a été vérifié. Ne tentez pas un second paiement réel.",
    donationCheckStatus: "Simuler une nouvelle vérification",
    donationStatusStillUnconfirmed:
      "État toujours non confirmé dans cette maquette. Aucun service de vérification n’est connecté.",
    donationRetrySimulation: "Recommencer la démonstration",
    donationReturn: "Retour à JoyFund",
    donationBrowseCampaigns: "Voir les campagnes illustratives",
    donationCampaignExample:
      "Les campagnes affichées sont des exemples de prototype, pas des besoins ouverts à la contribution.",
  });

  Object.assign(copy.en, {
    heroDonationCta: "Donate",
    heroCampaignCta: "Explore campaigns",
    fundraisingKicker: "Three pathways, one shared purpose",
    fundraisingTitle: "Solidarity can take many forms.",
    fundraisingNavLabel: "Fundraising models",
    celebrationPhotoAlt:
      "Illustrative photograph of people gathered as a community",
    fundraisingIntro:
      "JoyFund is exploring complementary ways to bring communities together around maternal and newborn care. These models are presented as initiatives in development, not as achieved results.",
    fundraisingModel01: "Impact Celebration",
    fundraisingModel02: "Impact Sports",
    fundraisingModel03: "Share a Drink",
    fundraisingExplore: "Explore the model",
    createKicker: "Model 01 · Impact Celebration",
    createTitle: "A meaningful moment can bring people together.",
    createText:
      "A birthday, wedding, community gathering or personal milestone can invite the people around you to support maternal and newborn care.",
    createStep1: "Choose an occasion that matters",
    createStep2: "Invite family and friends to take part",
    createStep3: "Mobilize support around care",
    celebrationFormHeading: "Prepare an invitation preview",
    celebrationOccasionLabel: "Name the occasion",
    celebrationOccasionPlaceholder: "e.g. A family birthday",
    celebrationTypeLabel: "Occasion type",
    celebrationTypeBirthday: "Birthday",
    celebrationTypeWedding: "Wedding",
    celebrationTypeGathering: "Community gathering",
    celebrationTypeMilestone: "Personal milestone",
    celebrationPreviewButton: "Preview invitation",
    celebrationPreviewTitle: "Your invitation text",
    celebrationInvitationLabel: "Editable preview",
    celebrationDraftLinkLabel: "Demo link · unpublished",
    celebrationDraftLinkText: "Open draft preview",
    celebrationInviteTemplate:
      "For {occasion} ({type}), I’d like to bring our community together to support access to maternal and newborn care. Explore how to take part in this community initiative.\n\nUnpublished demo preview: {link}",
    celebrationCopyButton: "Copy text",
    celebrationCopySuccess: "Text copied.",
    celebrationCopyUnavailable:
      "Automatic copying is unavailable. The text is selected so you can copy it manually.",
    celebrationTrackingNote:
      "This prototype does not create or publish a campaign. Contributions and tracking require an active campaign and verified data.",
    impactSportsKicker: "Model 02 · Impact Sports",
    impactSportsTitle: "Bring people together through movement.",
    impactSportsIntro:
      "Sporting activities could bring participants together around maternal and newborn health. The formats below are planning ideas, not confirmed events.",
    padelTitle: "Padel for Health",
    padelText:
      "Proposed padel gatherings as one way to bring communities together around access to care.",
    cyclingTitle: "Cycling · an international ambition",
    cyclingDate: "Proposed date: 3 June 2027",
    cyclingDuration: "Proposed format: 3 to 5 days",
    cyclingAmbition:
      "Planning ambition: engage participants in at least 60 countries. This reach is neither confirmed nor achieved.",
    runningTitle: "Running and marathons",
    runningText:
      "Amateur running formats could offer another way to connect people and mobilize support.",
    sportsSupportCta: "Explore the donation demo",
    shareDrinkKicker: "Model 03 · Share a Drink",
    shareDrinkTitle: "A one-time gesture, repeated at your own pace.",
    shareDrinkIntro:
      "Share a Drink suggests a one-time contribution of at least 500 XAF. Participants are encouraged to contribute at least once a month, with no subscription or automatic collection.",
    shareDrinkMinimumLabel: "Suggested one-time contribution",
    shareDrinkAmountAria: "Suggested minimum one-time contribution: 500 XAF",
    shareDrinkMonthlyLabel: "A gesture each month, if you choose",
    shareDrinkScenarioLabel:
      "Explore an illustrative scenario calculated at the suggested minimum of 500 XAF per person.",
    shareDrinkPeople: "{count} people",
    shareDrinkScenarioResult:
      "{count} one-time contributions of 500 XAF would represent {total} XAF in total. Illustrative scenario, not an actual collection.",
    shareDrinkDisclaimer:
      "This preview collects no money. It represents neither an outcome nor a promise of impact.",
    shareDrinkCta: "Make a one-time Share a Drink contribution",
    donationTitle: "Make a donation",
    donationDescription:
      "Explore a JoyFund donation-flow prototype. No real payment is processed.",
    donationBack: "Back to JoyFund",
    donationKicker: "Donation journey · Prototype",
    donationHeading: "Your contribution, in four steps.",
    donationIntro:
      "No account is required. Values stay in your browser and are not sent or saved. No real payment is processed.",
    donationContextLabel: "Your destination",
    donationContextGeneral: "General support for maternal and newborn care",
    donationContextCelebration: "Impact Celebration initiative",
    donationContextSports: "Impact Sports initiative",
    donationContextDrink: "Share a Drink initiative",
    donationCelebrationPreview:
      "Invitation preview “{occasion}” · {type} · unpublished",
    donationContextCampaign: "Campaign example · prototype only",
    donationContextUnknownCampaign:
      "Campaign unavailable · unrecognized example",
    donationUnavailableHeading: "This campaign is unavailable.",
    donationUnavailableBody:
      "The campaign ID is unknown or the campaign is not open in this prototype. No donation can be simulated in this context.",
    donationUnavailableUnknown: "Campaign ID not recognized.",
    donationUnavailableNotOpen: "This campaign example is not open.",
    donationUnavailableNotOpenBody:
      "This illustrative campaign is not accepting donations in the prototype. No donation can be simulated in this context.",
    donationFooterInformation: "Information and privacy",
    skipToContent: "Skip to content",
    donationStep1: "Contribution",
    donationStep2: "Details",
    donationStep3: "Payment",
    donationStep4: "Status",
    donationStepProgress: "Step {current} of {total}",
    donationProgressLabel: "Donation steps",
    donationFrequencyLegend: "Contribution type",
    donationAmountLabel: "Contribution amount",
    donationAmountHelp: "Enter an amount in XAF. Nothing will be charged.",
    donationAmountError: "Enter a valid whole amount in XAF.",
    donationDrinkMinimumError:
      "A one-time Share a Drink contribution must be at least 500 XAF.",
    donationOneTime: "One-time contribution",
    donationWeekly: "Weekly recurring · demo only",
    donationWeeklyNote:
      "Recurring payments are not configured. This choice only illustrates the interface; no future charge will be scheduled.",
    donationDrinkFrequencyNote:
      "Share a Drink remains a one-time contribution. No subscription or monthly charge is offered.",
    donationNoAccount:
      "No account or profile is created. Entered values are not sent or saved.",
    donationContinue: "Continue",
    donationBackStep: "Back",
    donationDonorHeading: "How would you like to be represented?",
    donationDonorIntro:
      "Community affiliation and public display preference are independent. You may select more than one community.",
    donationCommunityLegend: "Community affiliation(s)",
    donationCommunityIndividual: "Individual / general",
    donationCommunityDiaspora: "Diaspora",
    donationCommunityFaith: "Faith community (unspecified)",
    donationCommunityCorporate: "Corporate community",
    donationCommunityAlumni: "Alumni community",
    donationCommunityNone: "No community selected",
    donationVisibilityLegend: "Public name visibility",
    donationAnonymous: "Remain anonymous",
    donationNamed: "Display my name",
    donationDisplayName: "Name to display",
    donationDisplayNamePlaceholder: "Your name",
    donationDisplayNameHelp:
      "This prototype choice publishes nothing. A real public display would require your consent and an active platform.",
    donationPrivacyNote:
      "Affiliation is optional and separate from public name visibility. No religious details or other sensitive information are requested; nothing is published or stored in this prototype.",
    donationPaymentHeading: "Choose a demo payment method",
    donationPaymentIntro:
      "These options are for exploring the prototype only. They do not confirm CamPay availability.",
    donationPaymentMethodLegend: "Payment method",
    donationPaymentSelectError: "Choose a demo payment method to continue.",
    donationMethodMtn: "MTN Mobile Money · example",
    donationMethodOrange: "Orange Money · example",
    donationMethodCard: "Bank card · example",
    donationProviderNote:
      "No payment method is connected. Do not enter a phone number, card details or PIN.",
    donationSummaryHeading: "Summary",
    donationSummaryAmount: "Amount",
    donationSummaryFrequency: "Frequency",
    donationSummaryCommunity: "Community",
    donationSummaryVisibility: "Display",
    donationStartSimulation: "Start simulation",
    donationSimulationLabel: "Simulation only · no payment will be processed.",
    donationOutcomeHeading: "Choose a fictional provider response",
    donationOutcomeIntro:
      "This step contacts no provider. Choose a state to explore the prototype screens.",
    donationOutcomeSuccess: "Simulate a “successful” response",
    donationOutcomePending: "Simulate a “pending” response",
    donationOutcomeFailure: "Simulate a “failed” response",
    donationOutcomeCancelled: "Simulate a “cancelled” response",
    donationOutcomeUncertain: "Simulate an uncertain outcome",
    donationResultHeading: "Simulated status · no real payment",
    donationResultSuccess:
      "Simulated response: success. No payment was processed, no donation was received and no receipt was issued.",
    donationResultPending:
      "Simulated response: pending. No real payment was verified. Do not retry a real payment from this prototype.",
    donationResultFailure:
      "Simulated response: failure. No payment was processed. A further attempt is shown for demonstration only.",
    donationResultCancelled:
      "Simulated response: cancelled. No payment was processed.",
    donationResultUncertain:
      "Simulated response: uncertain. No real payment was verified. Do not make a second real payment.",
    donationCheckStatus: "Simulate another status check",
    donationStatusStillUnconfirmed:
      "Still unconfirmed in this prototype. No status service is connected.",
    donationRetrySimulation: "Restart the demo",
    donationReturn: "Back to JoyFund",
    donationBrowseCampaigns: "View illustrative campaigns",
    donationCampaignExample:
      "Campaigns shown are prototype examples, not open needs accepting contributions.",
  });

  let refreshCampaignListing = null;
  let refreshMissionPage = null;
  let refreshDonationWorkflow = null;
  let refreshFundraisingInteractions = null;

  function applyLanguage() {
    const c = copy[language];
    document.documentElement.lang = language;
    if (languageButton) {
      languageButton.textContent = language === "fr" ? "FR" : "EN";
      languageButton.setAttribute(
        "aria-label",
        language === "fr" ? "Passer à l'anglais" : "Passer au français",
      );
    }
    if (footerLanguage)
      footerLanguage.textContent = language === "fr" ? "FR / EN" : "EN / FR";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!c[key]) return;
      if (key === "campaignTitle") el.innerHTML = c[key];
      else el.textContent = c[key];
    });

    document.querySelectorAll("[data-i18n-content]").forEach((el) => {
      const key = el.dataset.i18nContent;
      if (c[key]) el.setAttribute("content", c[key]);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (c[key]) el.setAttribute("placeholder", c[key]);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const key = el.dataset.i18nAriaLabel;
      if (c[key]) el.setAttribute("aria-label", c[key]);
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (c[key]) el.setAttribute("alt", c[key]);
    });

    const heroPhoto = document.querySelector(".hero-photo");
    if (heroPhoto) {
      heroPhoto.alt =
        language === "fr"
          ? "Photographie illustrative d’une mère avec son nouveau-né"
          : "Illustrative photograph of a mother with her newborn";
    }
    if (refreshCampaignListing) refreshCampaignListing();
    if (refreshMissionPage) refreshMissionPage();
    if (refreshFundraisingInteractions) refreshFundraisingInteractions();
    if (refreshDonationWorkflow) refreshDonationWorkflow();
    filterHelpResults();
  }

  function toggleLanguage() {
    language = language === "fr" ? "en" : "fr";
    localStorage.setItem("joyfund-language", language);
    applyLanguage();
  }

  function normalizeSearchText(value) {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLocaleLowerCase(language);
  }

  function filterHelpResults() {
    const input = document.querySelector("#help-search-input");
    if (!input) return;

    const query = normalizeSearchText(input.value.trim());
    let visibleItems = 0;
    document.querySelectorAll("[data-help-group]").forEach((group) => {
      const items = Array.from(group.querySelectorAll("[data-help-item]"));
      let groupVisible = 0;
      items.forEach((item) => {
        const matches =
          !query || normalizeSearchText(item.textContent).includes(query);
        item.hidden = !matches;
        if (matches) groupVisible++;
      });
      group.hidden = groupVisible === 0;
      visibleItems += groupVisible;
    });

    const noResults = document.querySelector("#help-no-results");
    if (noResults) noResults.hidden = visibleItems > 0;
  }

  function initCampaignListing() {
    const results = document.querySelector("#campaign-results");
    if (!results) return;

    const campaignData = [
      {
        id: "maternal-care",
        status: "active",
        date: "2026-10-15",
        raised: 1440000,
        goal: 2000000,
        image: "healthcare/hospital-team.jpg",
        title: "demoCamp1Title",
        description: "demoCamp1Text",
        meta: "demoCamp1Meta",
      },
      {
        id: "antenatal-visits",
        status: "active",
        date: "2026-09-20",
        raised: 860000,
        goal: 1200000,
        image: "healthcare/medical-professional.jpg",
        title: "demoCamp2Title",
        description: "demoCamp2Text",
        meta: "demoCamp2Meta",
      },
      {
        id: "care-travel",
        status: "active",
        date: "2026-08-03",
        raised: 320000,
        goal: 900000,
        image: "healthcare/stethoscope-medical-care.jpg",
        title: "demoCamp3Title",
        description: "demoCamp3Text",
        meta: "demoCamp3Meta",
      },
      {
        id: "consultation-equipment",
        status: "upcoming",
        date: "2026-11-02",
        raised: 0,
        goal: 950000,
        image: "healthcare/doctor-clinic-consultation.jpg",
        title: "demoCamp4Title",
        description: "demoCamp4Text",
        meta: "demoCamp4Meta",
      },
      {
        id: "community-health",
        status: "completed",
        date: "2026-06-17",
        raised: 1000000,
        goal: 1000000,
        image: "community-support/community-youth-support.jpg",
        title: "demoCamp5Title",
        description: "demoCamp5Text",
        meta: "demoCamp5Meta",
      },
      {
        id: "care-review",
        status: "paused",
        date: "2026-05-04",
        raised: 370000,
        goal: 1000000,
        image: "healthcare/nurse-providing-care.jpg",
        title: "demoCamp6Title",
        description: "demoCamp6Text",
        meta: "demoCamp6Meta",
      },
    ];
    const validStatuses = new Set([
      "all",
      "active",
      "upcoming",
      "completed",
      "paused",
      "closed",
      "unavailable",
    ]);
    const pageSize = 12;
    const form = document.querySelector("#campaign-search-form");
    const searchInput = document.querySelector("#campaign-search-input");
    const sortSelect = document.querySelector("#campaign-sort");
    const clearButton = document.querySelector("#campaign-clear");
    const emptyState = document.querySelector("#campaign-empty");
    const emptyTitle = document.querySelector("#campaign-empty-title");
    const resultCount = document.querySelector("#campaign-result-count");
    const pagination = document.querySelector("#campaign-pagination");

    function readUrlState() {
      const params = new URLSearchParams(window.location.search);
      const status = params.get("status");
      const sort = params.get("sort");
      const requestedPage = Number.parseInt(params.get("page") || "1", 10);
      return {
        query: (params.get("q") || "").trim(),
        status: validStatuses.has(status) ? status : "active",
        sort: sort === "oldest" ? "oldest" : "newest",
        page:
          Number.isInteger(requestedPage) && requestedPage > 0
            ? requestedPage
            : 1,
      };
    }

    let state = readUrlState();

    function syncControls() {
      searchInput.value = state.query;
      sortSelect.value = state.sort;
      document.querySelectorAll("[data-campaign-status]").forEach((button) => {
        button.setAttribute(
          "aria-pressed",
          String(button.dataset.campaignStatus === state.status),
        );
      });
      clearButton.hidden =
        !state.query && state.status === "active" && state.sort === "newest";
    }

    function updateUrl(pushHistory) {
      const params = new URLSearchParams();
      if (state.query) params.set("q", state.query);
      if (state.status !== "active" && state.status !== "all")
        params.set("status", state.status);
      if (state.sort !== "newest") params.set("sort", state.sort);
      if (state.page > 1) params.set("page", String(state.page));
      const query = params.toString();
      const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
      if (pushHistory)
        window.history.pushState({ campaignListing: true }, "", nextUrl);
      else window.history.replaceState({ campaignListing: true }, "", nextUrl);
    }

    function createCampaignCard(campaign, featured) {
      const c = copy[language];
      const article = document.createElement("article");
      article.className = featured
        ? "campaign-card campaign-card--featured"
        : "campaign-card";
      article.dataset.campaignId = campaign.id;

      const media = document.createElement("div");
      media.className = "campaign-card-media";
      const image = document.createElement("img");
      image.src = `../joyfund-prototype-assets/images/${campaign.image}`;
      image.alt = c.campaignImageAlt;
      image.loading = "lazy";
      media.appendChild(image);

      const body = document.createElement("div");
      body.className = "campaign-card-body";
      const status = document.createElement("span");
      status.className = "campaign-card-status";
      status.textContent =
        c[
          `campaignStatus${campaign.status[0].toUpperCase()}${campaign.status.slice(1)}`
        ] || c.campaignExample;
      const title = document.createElement("h3");
      title.className = "campaign-card-title";
      title.textContent = c[campaign.title];
      const description = document.createElement("p");
      description.className = "campaign-card-description";
      description.textContent = c[campaign.description];
      const meta = document.createElement("p");
      meta.className = "campaign-card-meta";
      meta.textContent = c[campaign.meta];

      const progressValue =
        campaign.goal > 0
          ? Math.min(100, Math.round((campaign.raised / campaign.goal) * 100))
          : 0;
      const progress = document.createElement("div");
      progress.className = "campaign-progress";
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-valuemin", "0");
      progress.setAttribute("aria-valuemax", "100");
      progress.setAttribute("aria-valuenow", String(progressValue));
      progress.setAttribute(
        "aria-valuetext",
        c.campaignProgressLabel.replace("{progress}", String(progressValue)),
      );
      const progressFill = document.createElement("span");
      progressFill.style.width = `${progressValue}%`;
      progress.appendChild(progressFill);
      const progressLabel = document.createElement("p");
      progressLabel.className = "campaign-progress-label";
      progressLabel.textContent = c.campaignProgressLabel.replace(
        "{progress}",
        String(progressValue),
      );

      const finances = document.createElement("div");
      finances.className = "campaign-card-finances";
      [
        [campaign.raised, c.campaignRaisedLabel],
        [campaign.goal, c.campaignGoalLabel],
      ].forEach(([amount, label]) => {
        const item = document.createElement("p");
        const value = document.createElement("strong");
        value.textContent = `${new Intl.NumberFormat(language === "fr" ? "fr-CM" : "en-CM", { maximumFractionDigits: 0 }).format(amount)} XAF`;
        item.append(value, document.createTextNode(label));
        finances.appendChild(item);
      });

      const action = document.createElement("a");
      action.className = "campaign-card-action";
      if (campaign.status === "active") {
        action.href = `../donate/index.html?campaign=${encodeURIComponent(campaign.id)}&source=campaigns`;
        action.textContent = c.campaignDonationDemo;
        action.setAttribute(
          "aria-label",
          `${c.campaignDonationDemo}: ${c[campaign.title]}`,
        );
      } else {
        action.href = "#campaign-detail-placeholder";
        action.textContent = c.campaignDetailLink;
      }

      body.append(
        status,
        title,
        description,
        meta,
        finances,
        progress,
        progressLabel,
        action,
      );
      article.append(media, body);
      return article;
    }

    function renderPagination(pageCount) {
      pagination.replaceChildren();
      pagination.hidden = pageCount <= 1;
      if (pageCount <= 1) return;

      const c = copy[language];
      const previous = document.createElement("button");
      previous.type = "button";
      previous.textContent = c.campaignPrevious;
      previous.setAttribute("aria-label", c.campaignPrevious);
      previous.disabled = state.page === 1;
      previous.addEventListener("click", () => changePage(state.page - 1));

      const current = document.createElement("button");
      current.type = "button";
      current.textContent = String(state.page);
      current.setAttribute("aria-current", "page");
      current.setAttribute(
        "aria-label",
        c.campaignPageOf
          .replace("{page}", String(state.page))
          .replace("{total}", String(pageCount)),
      );

      const next = document.createElement("button");
      next.type = "button";
      next.textContent = c.campaignNext;
      next.setAttribute("aria-label", c.campaignNext);
      next.disabled = state.page === pageCount;
      next.addEventListener("click", () => changePage(state.page + 1));
      pagination.append(previous, current, next);
    }

    function render() {
      const c = copy[language];
      const query = normalizeSearchText(state.query);
      let matches = campaignData.filter((campaign) => {
        const statusMatches =
          state.status === "all" || campaign.status === state.status;
        const text = normalizeSearchText(
          `${c[campaign.title]} ${c[campaign.description]} ${c[campaign.meta]}`,
        );
        return statusMatches && (!query || text.includes(query));
      });
      matches.sort((a, b) =>
        state.sort === "newest"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date),
      );
      const pageCount = Math.max(1, Math.ceil(matches.length / pageSize));
      if (state.page > pageCount) state.page = pageCount;
      syncControls();

      const start = (state.page - 1) * pageSize;
      const currentPage = matches.slice(start, start + pageSize);
      results.replaceChildren(
        ...currentPage.map((campaign, index) =>
          createCampaignCard(campaign, state.page === 1 && index === 0),
        ),
      );
      resultCount.textContent = c[
        matches.length === 1
          ? "campaignResultCountOne"
          : "campaignResultCountMany"
      ].replace("{count}", String(matches.length));
      emptyState.hidden = matches.length > 0;
      if (matches.length === 0) {
        const key =
          state.query && state.status !== "active" && state.status !== "all"
            ? "campaignNoResultsCombined"
            : state.query
              ? "campaignNoResultsSearch"
              : state.status !== "all"
                ? "campaignNoResultsStatus"
                : "campaignNoResultsGeneral";
        emptyTitle.textContent = c[key];
      }
      renderPagination(pageCount);
    }

    function applyState(pushHistory) {
      updateUrl(pushHistory);
      render();
    }

    function changePage(page) {
      state.page = page;
      applyState(true);
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      state.query = searchInput.value.trim();
      state.page = 1;
      applyState(true);
    });

    let searchTimer = 0;
    searchInput.addEventListener("input", () => {
      if (window.matchMedia("(max-width: 820px)").matches) return;
      window.clearTimeout(searchTimer);
      searchTimer = window.setTimeout(() => {
        state.query = searchInput.value.trim();
        state.page = 1;
        applyState(true);
      }, 300);
    });

    document.querySelectorAll("[data-campaign-status]").forEach((button) => {
      button.addEventListener("click", () => {
        state.status = button.dataset.campaignStatus;
        state.page = 1;
        applyState(true);
      });
    });

    sortSelect.addEventListener("change", () => {
      state.sort = sortSelect.value;
      state.page = 1;
      applyState(true);
    });

    function clearFilters() {
      state.query = "";
      state.status = "active";
      state.sort = "newest";
      state.page = 1;
      applyState(true);
    }

    clearButton.addEventListener("click", clearFilters);
    document.querySelectorAll("[data-campaign-reset]").forEach((button) => {
      button.addEventListener("click", clearFilters);
    });
    window.addEventListener("popstate", () => {
      state = readUrlState();
      render();
    });

    refreshCampaignListing = render;
    render();
  }

  function initFundraisingInteractions() {
    const celebrationForm = document.querySelector("#celebration-form");
    const celebrationPreview = document.querySelector("#celebration-preview");
    const invitation = document.querySelector("#celebration-invitation");
    const copyButton = document.querySelector("#celebration-copy");
    const copyStatus = document.querySelector("#celebration-copy-status");
    const occasionInput = document.querySelector("#celebration-occasion");
    const occasionType = document.querySelector("#celebration-type");
    const previewLink = document.querySelector("#celebration-preview-link");
    const drinkResult = document.querySelector("#share-drink-result");
    let activeDrinkCount = 1000;

    function renderInvitation() {
      if (!occasionInput || !occasionInput.value.trim()) return;
      const c = copy[language];
      const typeKey =
        {
          birthday: "celebrationTypeBirthday",
          wedding: "celebrationTypeWedding",
          gathering: "celebrationTypeGathering",
          milestone: "celebrationTypeMilestone",
        }[occasionType.value] || "celebrationTypeMilestone";
      const shareUrl = new URL("./donate/index.html", window.location.href);
      shareUrl.searchParams.set("initiative", "impact-celebration");
      shareUrl.searchParams.set("source", "home");
      shareUrl.searchParams.set("occasion", occasionInput.value.trim());
      shareUrl.searchParams.set("occasionType", occasionType.value);
      previewLink.href = shareUrl.href;
      invitation.value = c.celebrationInviteTemplate
        .replace("{occasion}", occasionInput.value.trim())
        .replace("{type}", c[typeKey])
        .replace("{link}", shareUrl.href);
    }

    if (celebrationForm) {
      celebrationForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!celebrationForm.reportValidity()) return;
        renderInvitation();
        celebrationPreview.hidden = false;
        copyStatus.textContent = "";
        invitation.focus();
      });
    }

    if (copyButton) {
      copyButton.addEventListener("click", () => {
        if (!invitation.value) return;
        const selectForManualCopy = () => {
          invitation.focus();
          invitation.select();
          copyStatus.textContent = copy[language].celebrationCopyUnavailable;
        };
        if (!navigator.clipboard || !window.isSecureContext) {
          selectForManualCopy();
          return;
        }
        navigator.clipboard
          .writeText(invitation.value)
          .then(() => {
            copyStatus.textContent = copy[language].celebrationCopySuccess;
          })
          .catch(() => {
            selectForManualCopy();
          });
      });
    }

    document.querySelectorAll("[data-drink-count]").forEach((button) => {
      button.addEventListener("click", () => {
        activeDrinkCount = Number(button.dataset.drinkCount);
        document.querySelectorAll("[data-drink-count]").forEach((option) => {
          option.setAttribute("aria-pressed", String(option === button));
        });
        renderDrinkScenario();
      });
    });

    function renderDrinkScenario() {
      if (!drinkResult) return;
      const c = copy[language];
      const count = new Intl.NumberFormat(
        language === "fr" ? "fr-CM" : "en-CM",
        { maximumFractionDigits: 0 },
      ).format(activeDrinkCount);
      const total = new Intl.NumberFormat(
        language === "fr" ? "fr-CM" : "en-CM",
        { maximumFractionDigits: 0 },
      ).format(activeDrinkCount * 500);
      document.querySelectorAll("[data-drink-count]").forEach((button) => {
        const label = new Intl.NumberFormat(
          language === "fr" ? "fr-CM" : "en-CM",
          { maximumFractionDigits: 0 },
        ).format(Number(button.dataset.drinkCount));
        button.setAttribute(
          "aria-label",
          c.shareDrinkPeople.replace("{count}", label),
        );
      });
      drinkResult.textContent = c.shareDrinkScenarioResult
        .replace("{count}", count)
        .replace("{total}", total);
    }

    refreshFundraisingInteractions = function () {
      if (celebrationPreview && !celebrationPreview.hidden) renderInvitation();
      renderDrinkScenario();
    };
    refreshFundraisingInteractions();
  }

  function initDonationWorkflow() {
    const workflow = document.querySelector("#donation-workflow");
    if (!workflow) return;

    const unavailable = document.querySelector("#donation-unavailable");
    const params = new URLSearchParams(window.location.search);
    const campaignId = params.get("campaign");
    const requestedInitiative = params.get("initiative");
    const requestedSource = params.get("source");
    const campaignContexts = {
      "maternal-care": { title: "demoCamp1Title", status: "active" },
      "antenatal-visits": { title: "demoCamp2Title", status: "active" },
      "care-travel": { title: "demoCamp3Title", status: "active" },
      "consultation-equipment": { title: "demoCamp4Title", status: "upcoming" },
      "community-health": { title: "demoCamp5Title", status: "completed" },
      "care-review": { title: "demoCamp6Title", status: "paused" },
    };
    const initiativeKeys = {
      general: "donationContextGeneral",
      "impact-celebration": "donationContextCelebration",
      "impact-sports": "donationContextSports",
      "share-a-drink": "donationContextDrink",
    };
    const returnPaths = {
      home: "../index.html#fundraising-models",
      campaigns: "../campaigns/index.html",
      mission: "../mission/index.html",
      direct: "../index.html",
      qr: "../index.html",
    };
    const source = Object.prototype.hasOwnProperty.call(
      returnPaths,
      requestedSource,
    )
      ? requestedSource
      : "direct";
    const contextPath = returnPaths[source];
    const campaignContext =
      campaignId &&
      Object.prototype.hasOwnProperty.call(campaignContexts, campaignId)
        ? campaignContexts[campaignId]
        : null;
    const initiative = Object.prototype.hasOwnProperty.call(
      initiativeKeys,
      requestedInitiative,
    )
      ? requestedInitiative
      : "general";
    const isShareDrink = !campaignId && initiative === "share-a-drink";
    const isInvalidCampaign =
      Boolean(campaignId) &&
      (!campaignContext || campaignContext.status !== "active");

    const contextName = document.querySelector("#donation-context-name");
    const contextDetail = document.querySelector("#donation-context-detail");
    const backLink = document.querySelector("#donation-back-link");
    const resultReturn = document.querySelector("#donation-result-return");
    const unavailableTitle = document.querySelector(
      "#donation-unavailable-title",
    );
    const unavailableMessage = document.querySelector(
      "#donation-unavailable-message",
    );
    const amountInput = document.querySelector("#donation-amount");
    const amountError = document.querySelector("#donation-amount-error");
    const contributionForm = document.querySelector(
      "#donation-contribution-form",
    );
    const detailsForm = document.querySelector("#donation-details-form");
    const paymentForm = document.querySelector("#donation-payment-form");
    const weeklyOption = document.querySelector("#donation-weekly-option");
    const frequencyNote = document.querySelector("#donation-frequency-note");
    const displayNameField = document.querySelector(
      "#donation-display-name-field",
    );
    const displayNameInput = document.querySelector("#donation-display-name");
    const paymentError = document.querySelector("#donation-payment-error");
    const paymentMethods = Array.from(
      document.querySelectorAll('input[name="payment-method"]'),
    );
    const startSimulationButton = document.querySelector(
      "#donation-start-simulation",
    );
    const outcomeChoices = document.querySelector("#donation-outcome-choices");
    const resultMessage = document.querySelector("#donation-result-message");
    const statusCheckButton = document.querySelector("#donation-status-check");
    const statusMessage = document.querySelector("#donation-status-message");
    const retryButton = document.querySelector("#donation-retry-simulation");
    const progressItems = Array.from(
      document.querySelectorAll("[data-progress-step]"),
    );
    const stepPanels = Array.from(
      document.querySelectorAll("[data-donation-step]"),
    );
    let currentStep = 1;
    let selectedOutcome = "";
    let statusChecked = false;

    function getCommunityLabels(c) {
      return {
        individual: c.donationCommunityIndividual,
        diaspora: c.donationCommunityDiaspora,
        faith: c.donationCommunityFaith,
        corporate: c.donationCommunityCorporate,
        alumni: c.donationCommunityAlumni,
      };
    }

    function renderContext() {
      const c = copy[language];
      if (campaignId) {
        if (campaignContext) {
          contextName.textContent = c[campaignContext.title];
          contextDetail.textContent =
            campaignContext.status === "active"
              ? c.donationCampaignExample
              : c.donationContextUnknownCampaign;
        } else {
          contextName.textContent = c.donationContextUnknownCampaign;
          contextDetail.textContent = c.donationUnavailableUnknown;
        }
      } else {
        contextName.textContent = c[initiativeKeys[initiative]];
        contextDetail.textContent = "";
        const occasion = params.get("occasion");
        if (initiative === "impact-celebration" && occasion) {
          const typeKeys = {
            birthday: "celebrationTypeBirthday",
            wedding: "celebrationTypeWedding",
            gathering: "celebrationTypeGathering",
            milestone: "celebrationTypeMilestone",
          };
          const typeKey =
            typeKeys[params.get("occasionType")] || "celebrationTypeMilestone";
          const safeOccasion = occasion
            .replace(/[\u0000-\u001f\u007f]/g, "")
            .slice(0, 80);
          contextDetail.textContent = c.donationCelebrationPreview
            .replace("{occasion}", safeOccasion)
            .replace("{type}", c[typeKey]);
        }
      }

      backLink.href = contextPath;
      resultReturn.href = contextPath;
      if (isInvalidCampaign) {
        workflow.hidden = true;
        unavailable.hidden = false;
        unavailableTitle.textContent = campaignContext
          ? c.donationUnavailableNotOpen
          : c.donationUnavailableHeading;
        unavailableMessage.textContent = campaignContext
          ? c.donationUnavailableNotOpenBody
          : c.donationUnavailableBody;
      }
    }

    function getFrequency() {
      return document.querySelector('input[name="frequency"]:checked').value;
    }

    function getSelectedCommunities(c) {
      const labels = getCommunityLabels(c);
      return Array.from(
        document.querySelectorAll('input[name="community"]:checked'),
      ).map((input) => labels[input.value]);
    }

    function renderSummary() {
      const c = copy[language];
      const amount = Number(amountInput.value);
      const formattedAmount = new Intl.NumberFormat(
        language === "fr" ? "fr-CM" : "en-CM",
        { maximumFractionDigits: 0 },
      ).format(Number.isFinite(amount) ? amount : 0);
      document.querySelector("#donation-summary-amount").textContent =
        `${formattedAmount} XAF`;
      document.querySelector("#donation-summary-frequency").textContent =
        getFrequency() === "weekly" ? c.donationWeekly : c.donationOneTime;
      const communities = getSelectedCommunities(c);
      document.querySelector("#donation-summary-community").textContent =
        communities.length ? communities.join(", ") : c.donationCommunityNone;
      const visibility = document.querySelector(
        'input[name="visibility"]:checked',
      ).value;
      document.querySelector("#donation-summary-visibility").textContent =
        visibility === "anonymous" ? c.donationAnonymous : c.donationNamed;
    }

    function renderProgress() {
      const c = copy[language];
      progressItems.forEach((item) => {
        if (Number(item.dataset.progressStep) === currentStep) {
          item.setAttribute("aria-current", "step");
        } else {
          item.removeAttribute("aria-current");
        }
      });
      document.querySelector("#donation-step-counter").textContent =
        c.donationStepProgress
          .replace("{current}", String(currentStep))
          .replace("{total}", "4");
    }

    function showStep(step, moveFocus) {
      currentStep = step;
      stepPanels.forEach((panel) => {
        panel.hidden = Number(panel.dataset.donationStep) !== step;
      });
      renderProgress();
      if (step === 3) renderSummary();
      if (step === 4) renderOutcome();
      if (moveFocus) {
        const heading = document.querySelector(
          `[data-donation-step="${step}"] h2`,
        );
        if (heading) heading.focus();
      }
    }

    function renderOutcome() {
      if (!selectedOutcome) return;
      const c = copy[language];
      const resultKey = {
        success: "donationResultSuccess",
        pending: "donationResultPending",
        failure: "donationResultFailure",
        cancelled: "donationResultCancelled",
        uncertain: "donationResultUncertain",
      }[selectedOutcome];
      resultMessage.textContent = c[resultKey];
      const needsStatusCheck =
        selectedOutcome === "pending" || selectedOutcome === "uncertain";
      statusCheckButton.hidden = !needsStatusCheck;
      statusMessage.hidden = !needsStatusCheck || !statusChecked;
      statusMessage.textContent = statusChecked
        ? c.donationStatusStillUnconfirmed
        : "";
      retryButton.hidden =
        selectedOutcome !== "failure" && selectedOutcome !== "cancelled";
    }

    function refresh() {
      const c = copy[language];
      renderContext();
      amountInput.min = isShareDrink ? "500" : "1";
      if (weeklyOption) {
        weeklyOption.hidden = isShareDrink;
        if (isShareDrink) {
          document.querySelector(
            'input[name="frequency"][value="one-time"]',
          ).checked = true;
        }
      }
      frequencyNote.textContent = isShareDrink
        ? c.donationDrinkFrequencyNote
        : c.donationWeeklyNote;
      if (!amountError.hidden) {
        const amount = Number(amountInput.value);
        amountError.textContent =
          isShareDrink && amount < 500
            ? c.donationDrinkMinimumError
            : c.donationAmountError;
      }
      if (!paymentError.hidden)
        paymentError.textContent = c.donationPaymentSelectError;
      renderProgress();
      renderSummary();
      renderOutcome();
    }

    contributionForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const amount = Number(amountInput.value);
      const minimum = isShareDrink ? 500 : 1;
      const valid =
        Number.isSafeInteger(amount) &&
        amount >= minimum &&
        amountInput.value.trim() !== "";
      amountError.hidden = valid;
      amountError.textContent = valid
        ? ""
        : isShareDrink && amount < 500
          ? copy[language].donationDrinkMinimumError
          : copy[language].donationAmountError;
      if (!valid) {
        amountInput.focus();
        return;
      }
      showStep(2, true);
    });

    detailsForm.addEventListener("change", (event) => {
      if (event.target.name === "visibility") {
        const named =
          document.querySelector('input[name="visibility"]:checked').value ===
          "named";
        displayNameField.hidden = !named;
        displayNameInput.required = named;
        if (!named) displayNameInput.value = "";
      }
    });

    detailsForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!detailsForm.reportValidity()) return;
      showStep(3, true);
    });

    paymentMethods.forEach((input) => {
      input.addEventListener("change", () => {
        startSimulationButton.disabled = false;
        paymentError.hidden = true;
      });
    });

    paymentForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!paymentMethods.some((input) => input.checked)) {
        paymentError.hidden = false;
        paymentError.textContent = copy[language].donationPaymentSelectError;
        paymentMethods[0].focus();
        return;
      }
      paymentMethods.forEach((input) => {
        input.disabled = true;
      });
      startSimulationButton.disabled = true;
      outcomeChoices.hidden = false;
      outcomeChoices.querySelector("h3").focus();
    });

    document.querySelectorAll("[data-simulated-outcome]").forEach((button) => {
      button.addEventListener("click", () => {
        selectedOutcome = button.dataset.simulatedOutcome;
        statusChecked = false;
        showStep(4, true);
      });
    });

    document.querySelectorAll("[data-donation-back]").forEach((button) => {
      button.addEventListener("click", () => {
        showStep(Number(button.dataset.donationBack), true);
      });
    });

    statusCheckButton.addEventListener("click", () => {
      statusChecked = true;
      renderOutcome();
      statusMessage.focus();
    });

    retryButton.addEventListener("click", () => {
      selectedOutcome = "";
      statusChecked = false;
      outcomeChoices.hidden = true;
      paymentMethods.forEach((input) => {
        input.disabled = false;
      });
      startSimulationButton.disabled = !paymentMethods.some(
        (input) => input.checked,
      );
      showStep(3, true);
    });

    refreshDonationWorkflow = refresh;
    refresh();
    if (isInvalidCampaign) {
      workflow.hidden = true;
      unavailable.hidden = false;
    }
  }

  if (languageButton) languageButton.addEventListener("click", toggleLanguage);
  if (footerLanguage) footerLanguage.addEventListener("click", toggleLanguage);
  const helpSearchInput = document.querySelector("#help-search-input");
  if (helpSearchInput)
    helpSearchInput.addEventListener("input", filterHelpResults);

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      mobileMenu.classList.toggle("open", !open);
      document.body.classList.toggle("menu-open", !open);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuButton.setAttribute("aria-expanded", "false");
        mobileMenu.classList.remove("open");
        document.body.classList.remove("menu-open");
      });
    });
  }

  let lastScrollY = window.scrollY;
  let lastScrollDirection = 1;

  window.addEventListener(
    "scroll",
    function () {
      lastScrollDirection = window.scrollY >= lastScrollY ? 1 : -1;
      lastScrollY = window.scrollY;
      if (header) header.classList.toggle("scrolled", window.scrollY > 48);
    },
    { passive: true },
  );

  const observer =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                entry.target.classList.remove("exit-up", "exit-down");
              } else {
                entry.target.classList.remove("visible");
                entry.target.classList.add(
                  lastScrollDirection >= 0 ? "exit-down" : "exit-up",
                );
              }
            });
          },
          { threshold: 0.08 },
        )
      : null;

  const sectionObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          function (entries) {
            entries.forEach(function (entry) {
              entry.target.classList.toggle("in-view", entry.isIntersecting);
            });
          },
          { threshold: 0.18 },
        )
      : null;

  document.querySelectorAll("main > section").forEach(function (section) {
    if (sectionObserver) sectionObserver.observe(section);
  });

  const canvasElements = [
    ".journey-stage",
    ".campaign-feature",
    ".campaign-tile",
    ".create-steps li",
    ".community-note",
    ".trust-list article",
    ".impact-model article",
    ".story-featured",
    ".story-row",
    ".featured-article",
    ".aside-item",
    ".faq-list details",
  ];
  canvasElements.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add("reveal");
    });
  });

  document.querySelectorAll(".reveal").forEach(function (el, index) {
    el.classList.add(index % 2 === 0 ? "from-left" : "from-right");
    const siblings = el.parentElement
      ? Array.from(el.parentElement.children).filter((child) =>
          child.classList.contains("reveal"),
        )
      : [];
    const siblingIndex = siblings.indexOf(el);
    el.style.transitionDelay =
      siblingIndex >= 0 ? `${(siblingIndex % 5) * 70}ms` : "0ms";
    if (observer) observer.observe(el);
    else el.classList.add("visible");
  });

  function initMissionPage() {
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
      const selectedNarrative = narratives[language][activeNarrative];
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
        language === "fr"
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
          language === "fr"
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
      const stage = stages[language][activeStage];
      const stageCount = stages[language].length;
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
        language === "fr"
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
      const selectedStages = stages[language];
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
      const selectedPlan = plans[language][activePlan];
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
        plans[language].length,
        language === "fr"
          ? `Année ${2026 + activePlan}, étape ${activePlan + 1} sur ${plans[language].length}`
          : `Year ${2026 + activePlan}, step ${activePlan + 1} of ${plans[language].length}`,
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
      const pageCount = narratives[language][activeNarrative].pages.length;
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
    refreshMissionPage = function () {
      renderNarrative();
      renderStage();
      renderPlan();
    };
    refreshMissionPage();
    updateStageFromScroll();
  }

  function updateScrollExpression() {
    document.querySelectorAll(".animated-title").forEach(function (heading) {
      const rect = heading.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress =
        rect.top < 0
          ? Math.min(100, (Math.abs(rect.top) / Math.max(viewport, 1)) * 100)
          : Math.max(0, 100 - (rect.top / viewport) * 100);
      heading.style.setProperty("--title-progress", progress.toFixed(0));
    });
  }

  window.addEventListener("scroll", updateScrollExpression, { passive: true });
  updateScrollExpression();

  initCampaignListing();
  initMissionPage();
  initFundraisingInteractions();
  initDonationWorkflow();
  applyLanguage();
})();
