import { workflowTranslations } from "./workflow-translations.js";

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
    menuClose: "Fermer le menu",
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
      "Ouvrez une carte pour consulter les détails de campagne. Aucun besoin réel n’est financé et aucun paiement n’est effectué.",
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
    skipMain: "Aller au contenu",
    campaignDetailsTitle: "Détails de la campagne · JoyFund",
    campaignLoading: "Chargement de la campagne…",
    campaignUnavailableKicker: "Campagne indisponible",
    campaignUnavailableTitle: "Cette campagne est introuvable.",
    campaignUnavailableText:
      "Le lien est peut-être incomplet ou la campagne n’est plus publiée.",
    campaignBackToListing: "Retour aux campagnes",
    campaignBreadcrumbLabel: "Fil d’Ariane",
    campaignShare: "Partager",
    campaignSummaryKicker: "Pourquoi cette campagne",
    campaignSummaryHeading: "En bref",
    campaignStoryHeading: "L’histoire de la campagne",
    campaignBeneficiaryHeading: "Qui bénéficie de l’appui",
    campaignUseHeading: "À quoi serviront les contributions",
    campaignFundingHeading: "Objectif de mobilisation",
    campaignDonate: "Faire un don",
    campaignInformationHeading: "Informations sur la campagne",
    campaignProgressPercent: "Progression : {progress} %",
    campaignProgressAccessible:
      "{progress} % atteint : {amount} collectés sur un objectif de {target}",
    campaignRemaining: "Il reste {amount} pour atteindre l’objectif.",
    campaignTargetReached: "L’objectif est atteint.",
    campaignTargetExceeded: "L’objectif a été dépassé.",
    campaignFinancialUnavailable: "Les informations financières ne sont pas disponibles.",
    campaignDonationUnavailable:
      "Les contributions ne peuvent pas être initiées pour cette campagne actuellement.",
    campaignDonationUnavailableUpcoming:
      "Cette campagne n’a pas encore commencé à recevoir des contributions.",
    campaignDonationUnavailableCompleted:
      "Cette campagne est terminée et n’accepte plus de contributions.",
    campaignDonationUnavailablePaused:
      "Cette campagne est momentanément en pause; les contributions sont suspendues.",
    campaignDonationUnavailableClosed:
      "Cette campagne est clôturée et n’accepte plus de contributions.",
    campaignDonationUnavailableUnavailable:
      "Les contributions sont indisponibles pour cette campagne.",
    campaignLinkCopied: "Lien de campagne copié.",
    campaignShareFailed: "Impossible de partager le lien pour le moment.",
    campaignOrganizer: "Organisateur",
    campaignLocation: "Lieu",
    campaignCategory: "Catégorie",
    campaignPublicationDate: "Publication",
    campaignDeadline: "Date limite",
    communityPartner1: "Institution communautaire illustrative",
    communityPartner2: "Structure communautaire illustrative",
    communityPartner3: "Service d’accompagnement illustratif",
    communityPartner4: "Équipement de santé · exemple",
    communityPartner5: "Équipe communautaire illustrative",
    communityPartner6: "Dispositif d’accès aux soins illustratif",
    demoLocationCentral: "Centre, Cameroun",
    demoLocationLittoral: "Littoral, Cameroun",
    demoLocationWest: "Ouest, Cameroun",
    demoLocationSouth: "Sud, Cameroun",
    demoLocationEast: "Est, Cameroun",
    demoCamp1Category: "Santé maternelle",
    demoCamp2Category: "Suivi prénatal",
    demoCamp3Category: "Accès aux soins",
    demoCamp4Category: "Équipement",
    demoCamp5Category: "Santé communautaire",
    demoCamp6Category: "Accès aux soins",
    demoCamp1Summary:
      "Cette campagne illustrative vise à expliquer comment un appui local pourrait faciliter le suivi maternel et réduire des obstacles pratiques.",
    demoCamp1Story:
      "Dans ce scénario prototype, des professionnels communiquent avec une structure locale pour identifier des besoins de suivi et les étapes nécessaires pour rendre les soins plus accessibles. La campagne présente le contexte général, sans documenter une situation personnelle ni promettre un résultat individuel.",
    demoCamp1Beneficiary:
      "Les bénéficiaires publics sont présentés de façon agrégée : des personnes accompagnées dans une zone illustrative pour faciliter l’accès à des soins essentiels.",
    demoCamp1Use:
      "Les contributions seraient destinées à illustrer l’appui au suivi et aux déplacements liés à une campagne de santé maternelle. Aucun budget détaillé ou engagement réel n’est associé à cette maquette.",
    demoCamp2Summary:
      "Cette campagne fictive explique l’importance d’une organisation simple permettant à des personnes enceintes de mieux préparer leurs consultations prénatales.",
    demoCamp2Story:
      "Le scénario met en évidence les délais, la distance et les frais pratiques qui peuvent compliquer le suivi prénatal. Il vise à montrer comment un appui collectif pourrait aider à clarifier les prochaines étapes et à rapprocher les familles d’une structure locale.",
    demoCamp2Beneficiary:
      "Le bénéfice public concerne un groupe général de personnes suivies dans une communauté illustrative, sans détail personnel identifiable.",
    demoCamp2Use:
      "Les contributions illustrent un soutien au suivi prénatal et à des barrières pratiques. Elles ne représentent aucun tarif, allocation réelle ou résultat garanti.",
    demoCamp3Summary:
      "Cette campagne fictive présente les difficultés pratiques liées au trajet vers un lieu de soins.",
    demoCamp3Story:
      "La maquette part d’un besoin de déplacement vers une consultation. Elle met en avant la préparation du trajet, l’orientation vers une structure appropriée et les limites pratiques pouvant affecter l’accès aux soins.",
    demoCamp3Beneficiary:
      "La présentation reste agrégée : elle concerne des personnes vivant dans une zone illustrative et faisant face à des obstacles de déplacement.",
    demoCamp3Use:
      "Les contributions seraient utilisées uniquement dans ce scénario pour illustrer l’aide à l’organisation du trajet, sans prix ni prestation réelle.",
    demoCamp4Summary:
      "Cette campagne illustrative est présentée avant son ouverture aux contributions.",
    demoCamp4Story:
      "Le scénario décrit la préparation d’un équipement de consultation. Il permet d’illustrer la planification publique d’une campagne, sans annonce de financement confirmé ni promesse d’installation.",
    demoCamp4Beneficiary:
      "Le public bénéficiaire serait présenté comme une communauté générale, sans photographie ni données personnelles.",
    demoCamp4Use:
      "L’objectif vise uniquement à illustrer une préparation matérielle. Aucun modèle budgétaire ou coût réel n’est fourni.",
    demoCamp5Summary:
      "Cette campagne fictive illustre une mobilisation de santé communautaire dont le statut est terminé.",
    demoCamp5Story:
      "Le scénario présente une période de mobilisation terminée dans la maquette. Il ne signifie ni succès vérifié ni intervention de santé effectivement réalisée.",
    demoCamp5Beneficiary:
      "Les personnes concernées sont représentées de manière anonymisée comme une communauté illustrative.",
    demoCamp5Use:
      "Les montants servent uniquement à illustrer un objectif atteint dans le prototype. Aucun usage réel des fonds n’est documenté.",
    demoCamp6Summary:
      "Cette campagne fictive illustre une pause temporaire du processus de mobilisation.",
    demoCamp6Story:
      "Dans ce scénario, les informations restent publiées afin d’en expliquer le contexte, mais les contributions sont suspendues pendant que la campagne est en pause.",
    demoCamp6Beneficiary:
      "Le contexte bénéficiaire reste général et ne contient aucune identité ni donnée personnelle.",
    demoCamp6Use:
      "L’appui envisagé serait lié à l’accès aux soins dans la maquette. Aucun budget réel ni engagement financier n’est établi.",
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
    menuClose: "Close menu",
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
      "Open a card to review campaign details. No real need is funded and no payment is processed.",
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
    campaignDetailsTitle: "Campaign details · JoyFund",
    campaignLoading: "Loading campaign…",
    campaignUnavailableKicker: "Campaign unavailable",
    campaignUnavailableTitle: "This campaign could not be found.",
    campaignUnavailableText:
      "The link may be incomplete or the campaign may no longer be published.",
    campaignBackToListing: "Back to campaigns",
    campaignBreadcrumbLabel: "Breadcrumb",
    campaignShare: "Share",
    campaignSummaryKicker: "Why this campaign",
    campaignSummaryHeading: "At a glance",
    campaignStoryHeading: "Campaign story",
    campaignBeneficiaryHeading: "Who benefits from the support",
    campaignUseHeading: "How contributions will be used",
    campaignFundingHeading: "Fundraising goal",
    campaignDonate: "Donate",
    campaignInformationHeading: "Campaign information",
    campaignProgressPercent: "Progress: {progress}%",
    campaignProgressAccessible:
      "{progress}% achieved: {amount} raised toward a target of {target}",
    campaignRemaining: "{amount} remaining to reach the target.",
    campaignTargetReached: "The target has been reached.",
    campaignTargetExceeded: "The target has been exceeded.",
    campaignFinancialUnavailable: "Financial information is unavailable.",
    campaignDonationUnavailable:
      "Contributions cannot currently be initiated for this campaign.",
    campaignDonationUnavailableUpcoming:
      "This campaign has not yet opened for contributions.",
    campaignDonationUnavailableCompleted:
      "This campaign is completed and no longer accepts contributions.",
    campaignDonationUnavailablePaused:
      "This campaign is temporarily paused and contributions are suspended.",
    campaignDonationUnavailableClosed:
      "This campaign is closed and no longer accepts contributions.",
    campaignDonationUnavailableUnavailable:
      "Contributions are unavailable for this campaign.",
    campaignLinkCopied: "Campaign link copied.",
    campaignShareFailed: "The campaign link could not be shared right now.",
    campaignOrganizer: "Organizer",
    campaignLocation: "Location",
    campaignCategory: "Category",
    campaignPublicationDate: "Publication date",
    campaignDeadline: "Fundraising deadline",
    communityPartner1: "Illustrative community institution",
    communityPartner2: "Illustrative community service",
    communityPartner3: "Illustrative care support service",
    communityPartner4: "Illustrative health equipment",
    communityPartner5: "Illustrative community team",
    communityPartner6: "Illustrative care-access initiative",
    demoLocationCentral: "Centre Region, Cameroon",
    demoLocationLittoral: "Littoral Region, Cameroon",
    demoLocationWest: "West Region, Cameroon",
    demoLocationSouth: "South Region, Cameroon",
    demoLocationEast: "East Region, Cameroon",
    demoCamp1Category: "Maternal health",
    demoCamp2Category: "Antenatal follow-up",
    demoCamp3Category: "Access to care",
    demoCamp4Category: "Equipment",
    demoCamp5Category: "Community health",
    demoCamp6Category: "Access to care",
    demoCamp1Summary:
      "This illustrative campaign explains how local support could improve maternal follow-up and reduce practical barriers.",
    demoCamp1Story:
      "In this prototype scenario, professionals coordinate with a local structure to identify follow-up needs and the steps required to make care more accessible. The campaign presents general context without describing a personal situation or promising an individual outcome.",
    demoCamp1Beneficiary:
      "Public beneficiaries are presented in aggregate: people supported in an illustrative area to facilitate access to essential care.",
    demoCamp1Use:
      "Contributions would illustrate support for maternal follow-up and related journeys. No detailed budget or real commitment is associated with this prototype.",
    demoCamp2Summary:
      "This fictional campaign explains how simple planning could help pregnant people prepare for antenatal consultations.",
    demoCamp2Story:
      "The scenario highlights timing, distance and practical costs that can complicate antenatal follow-up. It demonstrates how collective support could clarify next steps and bring families closer to a local facility.",
    demoCamp2Beneficiary:
      "The public benefit concerns a general group receiving follow-up within an illustrative community, with no identifiable personal details.",
    demoCamp2Use:
      "Contributions illustrate support for antenatal follow-up and practical barriers. They do not represent real fees, allocations or guaranteed outcomes.",
    demoCamp3Summary:
      "This fictional campaign describes practical difficulties involved in travelling to care.",
    demoCamp3Story:
      "The prototype begins with a need to travel for a consultation. It highlights journey planning, orientation to an appropriate facility and practical limits that may affect access to care.",
    demoCamp3Beneficiary:
      "The presentation remains aggregated: it concerns people living in an illustrative area and facing travel barriers.",
    demoCamp3Use:
      "Contributions would be used only within this scenario to illustrate help with travel planning, with no real prices or services.",
    demoCamp4Summary:
      "This illustrative campaign is presented before it opens to contributions.",
    demoCamp4Story:
      "The scenario describes planning consultation equipment. It illustrates public campaign preparation without announcing confirmed funding or a planned installation.",
    demoCamp4Beneficiary:
      "The intended beneficiary would be presented as a general community, with no personal photograph or data.",
    demoCamp4Use:
      "The goal only illustrates equipment planning. No real budget model or cost is provided.",
    demoCamp5Summary:
      "This fictional campaign illustrates community health mobilisation whose status is completed.",
    demoCamp5Story:
      "The scenario presents a mobilisation period completed within the prototype. It does not imply verified success or an actual healthcare intervention.",
    demoCamp5Beneficiary:
      "The people concerned are represented anonymously as an illustrative community.",
    demoCamp5Use:
      "The amounts only illustrate a target reached within the prototype. No real use of funds is documented.",
    demoCamp6Summary:
      "This fictional campaign illustrates a temporary pause in the mobilisation process.",
    demoCamp6Story:
      "In this scenario, information remains public to explain the context, but contributions are suspended while the campaign is paused.",
    demoCamp6Beneficiary:
      "The beneficiary context remains general and contains no identity or personal data.",
    demoCamp6Use:
      "The support envisaged relates to access to care within the prototype. No real budget or financial commitment is established.",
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

Object.assign(copy.fr, workflowTranslations.fr);
Object.assign(copy.en, workflowTranslations.en);

export { copy as translations };
