export const projects = [
  {
    slug: 'aria',
    name: 'ARIA',
    tagline: {
      fr: 'Agent d’analyse de comptes rendus d’activité',
      en: 'Activity report intelligence agent',
    },
    category: 'agents',
    year: '2026',
    period: { fr: 'févr. 2026', en: 'Feb 2026' },
    context: { fr: 'Hackathon', en: 'Hackathon' },
    role: {
      fr: 'Conception de l’architecture multi-agents, développement du backend et du graphe d’orchestration.',
      en: 'Multi-agent architecture design, backend development and orchestration graph.',
    },
    summary: {
      fr: 'Un système multi-agents qui lit des comptes rendus d’activité dans n’importe quel format, identifie le domaine métier, croise les sources et produit des recommandations traçables.',
      en: 'A multi-agent system that reads activity reports in any format, identifies the business domain, cross-checks sources and produces traceable recommendations.',
    },
    overview: {
      fr: [
        'Les comptes rendus d’activité contiennent beaucoup d’information utile, mais les relier entre eux et en tirer des décisions demande un temps que peu d’équipes ont. ARIA ne rédige pas de rapports : il les lit, les comprend et dit ce qu’ils signifient.',
        'On lui soumet des rapports existants (CSV, Excel, PDF, JSON, bases de données, API) et il identifie le domaine métier, localise les KPI pertinents, valide les données entre les sources et produit des analyses structurées ancrées dans les données réelles — jamais d’écart inventé, toujours un score de confiance explicite.',
      ],
      en: [
        'Activity reports hold a lot of useful information, but connecting the dots and turning it into decisions takes time most teams do not have. ARIA does not write reports: it reads them, understands them and tells you what they mean.',
        'You submit existing reports (CSV, Excel, PDF, JSON, databases, APIs) and it identifies the business domain, locates the relevant KPIs, cross-validates data across sources and produces structured insights grounded in the actual data — never an invented gap, always an explicit confidence score.',
      ],
    },
    highlights: {
      fr: [
        'Analyse adaptative au domaine : RH, finance, R&D, logistique, IT — sans configuration manuelle des KPI',
        'Extraction auto-extensible : quand un format n’est pas supporté, l’agent génère l’outil d’extraction manquant',
        'Enrichissement de contexte : un agent de recherche complète la base de connaissance avant l’analyse',
        'Raisonnement TRIZ : contradictions structurelles, causes racines et recommandations priorisées',
        'Recommandations actionnables : chacune porte un responsable, une échéance et un niveau de priorité',
        'Export multi-format : JSON, Markdown, HTML, PDF et PowerPoint',
      ],
      en: [
        'Domain-adaptive analysis: HR, finance, R&D, logistics, IT — with no manual KPI configuration',
        'Self-extending extraction: when a format is unsupported, the agent generates the missing extraction tool',
        'Context enrichment: a research agent completes the knowledge base before the analysis runs',
        'TRIZ-driven reasoning: structural contradictions, root causes and prioritised recommendations',
        'Action-ready output: every recommendation carries an owner, a timeline and a priority level',
        'Multi-format export: JSON, Markdown, HTML, PDF and PowerPoint',
      ],
    },
    architecture: [
      {
        title: { fr: 'Agent superviseur', en: 'Supervisor agent' },
        description: {
          fr: 'Reçoit les rapports, identifie le domaine métier et planifie la stratégie d’analyse.',
          en: 'Receives the reports, identifies the business domain and plans the analysis strategy.',
        },
      },
      {
        title: { fr: 'Tool Builder', en: 'Tool Builder' },
        description: {
          fr: 'Génère à la volée les outils d’extraction manquants quand un format n’est pas encore supporté.',
          en: 'Generates the missing extraction tools on the fly when a format is not yet supported.',
        },
      },
      {
        title: { fr: 'Research Agent', en: 'Research Agent' },
        description: {
          fr: 'Enrichit la base de connaissance quand le contexte métier est insuffisant pour conclure.',
          en: 'Enriches the knowledge base when the business context is too thin to conclude.',
        },
      },
      {
        title: { fr: 'Analyse & restitution', en: 'Analysis & reporting' },
        description: {
          fr: 'Croise les KPI, applique le raisonnement TRIZ et exporte un livrable traçable avec scores de confiance.',
          en: 'Cross-checks KPIs, applies TRIZ reasoning and exports a traceable deliverable with confidence scores.',
        },
      },
    ],
    stack: [
      'LangGraph',
      'LangChain',
      'MCP',
      'FastAPI',
      'SQLModel',
      'Alembic',
      'PostgreSQL',
      'WebSocket',
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Docker Compose',
    ],
    cardTags: ['LangGraph', 'FastAPI', 'PostgreSQL', 'React'],
    repoUrl: 'https://github.com/jaja07/Hack2Cash',
    featured: true,
  },
  {
    slug: 'tara',
    name: 'TARA',
    tagline: {
      fr: 'Roadmaps de transformation digitale générées par agents',
      en: 'Agent-generated digital transformation roadmaps',
    },
    category: 'agents',
    year: '2026',
    period: { fr: 'mai 2026', en: 'May 2026' },
    context: { fr: 'Projet M2 — ECE Paris', en: 'M2 project — ECE Paris' },
    role: {
      fr: 'Architecture du pipeline multi-agents, RAG local et backend FastAPI.',
      en: 'Multi-agent pipeline architecture, local RAG and FastAPI backend.',
    },
    summary: {
      fr: 'Un pipeline de quatre agents qui transforme la description d’une entreprise en feuille de route de transformation digitale structurée, ancrée dans un corpus documentaire.',
      en: 'A four-agent pipeline turning a company description into a structured digital transformation roadmap, grounded in a document corpus.',
    },
    overview: {
      fr: [
        'TARA prend un business case en texte libre et produit une feuille de route de transformation digitale cohérente et actionnable, construite sur des frameworks de référence.',
        'Le système ne repose pas sur de la génération libre : chaque agent structure son analyse à partir de documents récupérés dans un RAG local et d’un état partagé, pour que le livrable reste ancré et vérifiable.',
      ],
      en: [
        'TARA takes a free-text business case and produces a coherent, actionable digital transformation roadmap built on reference frameworks.',
        'The system does not rely on unconstrained generation: each agent structures its analysis from documents retrieved in a local RAG and from a shared state, so the deliverable stays grounded and verifiable.',
      ],
    },
    highlights: {
      fr: [
        'Orchestration multi-agents avec LangGraph et état partagé entre les étapes',
        'RAG local sur ChromaDB, alimenté par un corpus académique et professionnel',
        'Analyse structurée selon les 7 champs du Digital Transformation Canvas',
        'Appels LLM via NVIDIA NIM, backend FastAPI et frontend séparé',
      ],
      en: [
        'Multi-agent orchestration with LangGraph and shared state between stages',
        'Local RAG on ChromaDB, fed by an academic and professional corpus',
        'Structured analysis across the 7 fields of the Digital Transformation Canvas',
        'LLM calls through NVIDIA NIM, FastAPI backend and a separate frontend',
      ],
    },
    architecture: [
      {
        title: { fr: 'Planner Agent', en: 'Planner Agent' },
        description: {
          fr: 'Analyse le business case et en extrait les axes WHY / WHAT / HOW.',
          en: 'Analyses the business case and extracts the WHY / WHAT / HOW axes.',
        },
      },
      {
        title: { fr: 'Retrieval Agent (RAG)', en: 'Retrieval Agent (RAG)' },
        description: {
          fr: 'Génère trois requêtes ciblées, interroge ChromaDB et renvoie le contexte documentaire.',
          en: 'Generates three targeted queries, searches ChromaDB and returns the document context.',
        },
      },
      {
        title: { fr: 'Canvas Analyst Agent', en: 'Canvas Analyst Agent' },
        description: {
          fr: 'Analyse l’entreprise selon les 7 champs du Digital Transformation Canvas.',
          en: 'Analyses the company across the 7 fields of the Digital Transformation Canvas.',
        },
      },
      {
        title: { fr: 'Strategist Agent', en: 'Strategist Agent' },
        description: {
          fr: 'Propose les initiatives stratégiques et assemble la roadmap finale.',
          en: 'Proposes the strategic initiatives and assembles the final roadmap.',
        },
      },
    ],
    stack: ['LangGraph', 'ChromaDB', 'NVIDIA NIM', 'FastAPI', 'React', 'Docker', 'Python'],
    cardTags: ['LangGraph', 'ChromaDB', 'FastAPI', 'RAG'],
    repoUrl: 'https://github.com/jaja07/Transformation-Analysis-Roadmap-Agent',
    featured: true,
  },
  {
    slug: 'gemma-pruning',
    name: 'Gemma 4 Pruning',
    tagline: {
      fr: 'Compression de LLM sans réentraînement',
      en: 'Retraining-free LLM compression',
    },
    category: 'research',
    year: '2026',
    period: { fr: 'juin 2026', en: 'Jun 2026' },
    context: {
      fr: 'Resilient AI Challenge — ECE Paris',
      en: 'Resilient AI Challenge — ECE Paris',
    },
    role: {
      fr: 'Implémentation complète du pipeline de pruning et de l’estimateur d’information mutuelle.',
      en: 'Full implementation of the pruning pipeline and the mutual information estimator.',
    },
    summary: {
      fr: 'Un pipeline de pruning structurel non supervisé qui supprime les neurones redondants des couches FFN de Gemma 4, sans aucun réentraînement.',
      en: 'An unsupervised structural pruning pipeline that removes redundant neurons from Gemma 4’s FFN layers, with no retraining at all.',
    },
    overview: {
      fr: [
        'Réduire la taille d’un LLM passe le plus souvent par une phase de réentraînement coûteuse. Ce projet explore l’inverse : mesurer directement la redondance entre neurones et ne garder qu’un représentant par groupe.',
        'Le pipeline capture les activations des couches MLP via des hooks PyTorch, estime l’information mutuelle entre neurones pour construire une matrice de distances, projette cette matrice avec un MDS puis regroupe les neurones par KMeans. Les couches linéaires sont ensuite reconstruites et le modèle exporté avec sa configuration Hugging Face mise à jour.',
      ],
      en: [
        'Shrinking an LLM usually goes through an expensive retraining phase. This project explores the opposite: measuring neuron redundancy directly and keeping only one representative per group.',
        'The pipeline captures MLP layer activations through PyTorch hooks, estimates the mutual information between neurons to build a distance matrix, projects that matrix with MDS, then clusters neurons with KMeans. Linear layers are rebuilt and the model is exported with its Hugging Face configuration updated.',
      ],
    },
    highlights: {
      fr: [
        'Pruning non supervisé : aucune étiquette, aucun réentraînement après compression',
        'Redondance estimée par information mutuelle et entropie matricielle de Rényi',
        'Information mutuelle calculée par blocs et tokens sous-échantillonnés pour tenir en mémoire',
        'Reconstruction des couches linéaires et mise à jour d’`intermediate_size` dans la config',
      ],
      en: [
        'Unsupervised pruning: no labels, no retraining after compression',
        'Redundancy estimated with mutual information and matrix-based Rényi entropy',
        'Block-wise mutual information and sub-sampled tokens to fit in memory',
        'Linear layers rebuilt and `intermediate_size` updated in the model config',
      ],
    },
    architecture: [
      {
        title: { fr: 'Capture des activations', en: 'Activation capture' },
        description: {
          fr: 'Hooks PyTorch sur les projections `down_proj` du modèle chargé en bfloat16.',
          en: 'PyTorch hooks on the `down_proj` projections of the model loaded in bfloat16.',
        },
      },
      {
        title: { fr: 'Matrice de distances', en: 'Distance matrix' },
        description: {
          fr: 'Estimation de l’information mutuelle entre neurones, calculée par blocs.',
          en: 'Mutual information between neurons, estimated block by block.',
        },
      },
      {
        title: { fr: 'MDS + KMeans', en: 'MDS + KMeans' },
        description: {
          fr: 'Projection de la matrice puis regroupement des neurones redondants en clusters.',
          en: 'Matrix projection, then clustering of redundant neurons.',
        },
      },
      {
        title: { fr: 'Reconstruction & export', en: 'Rebuild & export' },
        description: {
          fr: 'Un neurone conservé par cluster, couches reconstruites et sauvegarde au format Hugging Face.',
          en: 'One neuron kept per cluster, layers rebuilt and the model saved in Hugging Face format.',
        },
      },
    ],
    stack: [
      'PyTorch',
      'Transformers',
      'Hugging Face Datasets',
      'scikit-learn',
      'NumPy',
      'Gemma 4',
    ],
    cardTags: ['PyTorch', 'Transformers', 'scikit-learn'],
    repoUrl: 'https://github.com/jaja07/Gemma4-Pruning',
    featured: true,
  },
  {
    slug: 'human-robot-interaction',
    name: 'Human-Robot Interaction',
    tagline: {
      fr: 'Détection de gestes temps réel pour l’Industrie 5.0',
      en: 'Real-time gesture detection for Industry 5.0',
    },
    category: 'vision',
    year: '2026',
    period: { fr: 'juin 2026', en: 'Jun 2026' },
    context: {
      fr: 'Computer Vision for Industry 5.0 — ECE Paris',
      en: 'Computer Vision for Industry 5.0 — ECE Paris',
    },
    role: {
      fr: 'Pipeline de données, fine-tuning YOLOv8 et évaluation.',
      en: 'Data pipeline, YOLOv8 fine-tuning and evaluation.',
    },
    summary: {
      fr: 'Deux modèles YOLOv8 en parallèle sur la même image : présence humaine et cinq gestes de commande robot, à 2,2 ms par image.',
      en: 'Two YOLOv8 models running side by side on the same frame: human presence and five robot command gestures, at 2.2 ms per image.',
    },
    overview: {
      fr: [
        'Dans un atelier collaboratif, un robot doit savoir qu’un humain est présent et comprendre ce qu’il lui demande. Ce système combine deux détecteurs sur le même flux vidéo.',
        'Le premier est un YOLOv8 pré-entraîné sur COCO, filtré sur la classe `person`, qui n’a pas besoin de fine-tuning. Le second est un YOLOv8 affiné sur un sous-ensemble filtré du dataset HaGRID : il reconnaît cinq gestes utilisables comme commandes — `stop` (arrêter), `like` (valider), `one` (pointer une direction), `fist` (pause) et `peace` (salutation).',
      ],
      en: [
        'In a collaborative workshop, a robot needs to know a human is there and understand what they are asking for. This system runs two detectors on the same video stream.',
        'The first is a YOLOv8 pre-trained on COCO, filtered to the `person` class, with no fine-tuning needed. The second is a YOLOv8 fine-tuned on a filtered HaGRID subset, recognising five gestures usable as commands — `stop`, `like` (validate), `one` (point a direction), `fist` (pause) and `peace` (greeting).',
      ],
    },
    highlights: {
      fr: [
        'Deux détecteurs YOLOv8 en parallèle : présence humaine et gestes de commande',
        'Fine-tuning sur un sous-ensemble filtré du dataset HaGRID',
        'Évaluation sur 882 images jamais vues à l’entraînement',
        'Métriques régénérées automatiquement à chaque exécution du script d’évaluation',
      ],
      en: [
        'Two YOLOv8 detectors in parallel: human presence and command gestures',
        'Fine-tuned on a filtered subset of the HaGRID dataset',
        'Evaluated on 882 images never seen during training',
        'Metrics regenerated automatically on every run of the evaluation script',
      ],
    },
    architecture: [
      {
        title: { fr: 'Préparation des données', en: 'Data preparation' },
        description: {
          fr: 'Téléchargement du sous-ensemble HaGRID et conversion au format YOLO avec split train/val/test.',
          en: 'HaGRID subset download and conversion to YOLO format with a train/val/test split.',
        },
      },
      {
        title: { fr: 'Entraînement', en: 'Training' },
        description: {
          fr: 'Fine-tuning de YOLOv8 sur les cinq classes de gestes retenues.',
          en: 'YOLOv8 fine-tuning on the five selected gesture classes.',
        },
      },
      {
        title: { fr: 'Évaluation', en: 'Evaluation' },
        description: {
          fr: 'mAP, précision, rappel, F1 et matrice de confusion sur le split de test.',
          en: 'mAP, precision, recall, F1 and confusion matrix on the test split.',
        },
      },
      {
        title: { fr: 'Inférence temps réel', en: 'Real-time inference' },
        description: {
          fr: 'Les deux modèles tournent sur la même image et fusionnent leurs détections.',
          en: 'Both models run on the same frame and merge their detections.',
        },
      },
    ],
    metrics: [
      { value: '0.995', label: { fr: 'mAP50', en: 'mAP50' } },
      { value: '0.860', label: { fr: 'mAP50-95', en: 'mAP50-95' } },
      { value: '0.992', label: { fr: 'rappel moyen', en: 'mean recall' } },
      { value: '2.2 ms', label: { fr: 'par image (RTX 4060)', en: 'per image (RTX 4060)' } },
    ],
    stack: ['YOLOv8', 'Ultralytics', 'PyTorch', 'OpenCV', 'HaGRID', 'uv'],
    cardTags: ['YOLOv8', 'PyTorch', 'OpenCV'],
    repoUrl: 'https://github.com/jaja07/Human-robot-interaction-detection',
    featured: true,
  },
  {
    slug: 'prisma',
    name: 'P.R.I.S.M.A',
    image: '/projects/prisma.jpg',
    tagline: {
      fr: 'Contrôle qualité de PCB en architecture serverless',
      en: 'PCB quality control on a serverless architecture',
    },
    category: 'cloud',
    year: '2026',
    period: { fr: 'juin 2026', en: 'Jun 2026' },
    context: { fr: 'Projet cloud & MLOps — ECE Paris', en: 'Cloud & MLOps project — ECE Paris' },
    role: {
      fr: 'Conception de l’architecture événementielle et développement de l’API d’inférence.',
      en: 'Event-driven architecture design and inference API development.',
    },
    summary: {
      fr: 'Une chaîne événementielle sur Azure qui inspecte automatiquement les cartes électroniques en fin de ligne d’assemblage et archive chaque diagnostic.',
      en: 'An event-driven Azure pipeline that automatically inspects circuit boards at the end of the assembly line and archives every diagnosis.',
    },
    overview: {
      fr: [
        'Des caméras en bout de ligne d’assemblage déposent les photos des cartes électroniques dans un conteneur Azure Blob Storage. À partir de là, tout est automatique et asynchrone.',
        'Un dispatcher réagit au dépôt du fichier et pousse un message léger dans une file d’attente. Un worker dépile dès qu’il a des ressources, récupère l’image et appelle l’API d’inférence, qui compare la carte inspectée à son image de référence « golden ». Le rapport complet part dans le conteneur de sortie, les métadonnées dans Cosmos DB.',
      ],
      en: [
        'Cameras at the end of the assembly line drop circuit board photos into an Azure Blob Storage container. From there, everything is automatic and asynchronous.',
        'A dispatcher reacts to the new file and pushes a lightweight message into a queue. A worker picks it up as soon as it has capacity, fetches the image and calls the inference API, which compares the inspected board with its "golden" reference image. The full report goes to the output container, the metadata to Cosmos DB.',
      ],
    },
    highlights: {
      fr: [
        'Architecture événementielle : Blob Trigger, file d’attente et Queue Trigger, entièrement découplée',
        'Inférence sur modèle exporté en ONNX, conteneurisée et déployée sur Azure Container Apps',
        'Comparaison à une image de référence « golden » résolue par identifiant de template',
        'Traçabilité complète : rapport JSON archivé, métadonnées (latence, score, statut) dans Cosmos DB',
      ],
      en: [
        'Event-driven architecture: Blob Trigger, queue and Queue Trigger, fully decoupled',
        'Inference on an ONNX-exported model, containerised and deployed on Azure Container Apps',
        'Comparison against a "golden" reference image, resolved by template id',
        'Full traceability: archived JSON report, metadata (latency, score, status) in Cosmos DB',
      ],
    },
    architecture: [
      {
        title: { fr: 'Ingestion', en: 'Ingestion' },
        description: {
          fr: 'Les caméras déposent les images dans le conteneur `input`, nommées `[IDTemplate]_[Defaut].jpg`.',
          en: 'Cameras drop images into the `input` container, named `[TemplateID]_[Defect].jpg`.',
        },
      },
      {
        title: { fr: 'Dispatcher', en: 'Dispatcher' },
        description: {
          fr: 'Une Azure Function Blob Trigger pousse un message JSON dans la file `process-queue`.',
          en: 'A Blob Trigger Azure Function pushes a JSON message into the `process-queue`.',
        },
      },
      {
        title: { fr: 'Worker', en: 'Worker' },
        description: {
          fr: 'Une Azure Function Queue Trigger dépile, télécharge l’image et appelle l’API d’inférence.',
          en: 'A Queue Trigger Azure Function dequeues, downloads the image and calls the inference API.',
        },
      },
      {
        title: { fr: 'Inférence & persistance', en: 'Inference & persistence' },
        description: {
          fr: 'FastAPI + ONNX sur Container Apps ; rapport JSON dans `output`, métadonnées dans Cosmos DB.',
          en: 'FastAPI + ONNX on Container Apps; JSON report to `output`, metadata to Cosmos DB.',
        },
      },
    ],
    stack: [
      'Azure Functions',
      'Azure Blob Storage',
      'Azure Queue Storage',
      'Azure Container Apps',
      'Cosmos DB',
      'FastAPI',
      'ONNX',
      'Docker',
    ],
    cardTags: ['Azure', 'FastAPI', 'ONNX', 'Docker'],
    repoUrl:
      'https://github.com/jaja07/P.R.I.S.M.A-PCB-Recognition-and-Inspection-Serverless-ML-Architecture-',
  },
  {
    slug: 'rescuebot',
    image: '/projects/rescuebot.jpg',
    name: 'RescueBot',
    tagline: {
      fr: 'Agent de sauvetage entraîné par renforcement',
      en: 'Rescue agent trained with reinforcement learning',
    },
    category: 'rl',
    year: '2026',
    period: { fr: 'avr. — mai 2026', en: 'Apr — May 2026' },
    context: { fr: 'Projet M2 — ECE Paris', en: 'M2 project — ECE Paris' },
    role: {
      fr: 'Modélisation du MDP, environnement Pygame et entraînement de la politique.',
      en: 'MDP modelling, Pygame environment and policy training.',
    },
    summary: {
      fr: 'Un agent qui apprend à traverser une carte de catastrophe, récupérer des survivants et les déposer en zone d’évacuation — entraîné avec REINFORCE.',
      en: 'An agent learning to cross a disaster map, pick up survivors and drop them at evacuation zones — trained with REINFORCE.',
    },
    overview: {
      fr: [
        'RescueBot évolue sur une grille 20×20 parsemée de murs, de zones dangereuses, de survivants et de zones d’évacuation. Il doit maximiser sa récompense totale en sauvant un maximum de personnes sans traverser les zones de danger.',
        'L’observation est un vecteur de 490 valeurs : une fenêtre locale 11×11 encodée sur 4 canaux binaires (mur, danger, survivant, zone d’évacuation) pour la perception spatiale, plus 6 caractéristiques globales — direction vers le survivant le plus proche, direction vers la zone d’évacuation, indicateur de portage et ratio de survivants restants.',
      ],
      en: [
        'RescueBot moves on a 20×20 grid scattered with walls, danger zones, survivors and evacuation areas. It must maximise total reward by rescuing as many people as possible without crossing danger zones.',
        'The observation is a 490-value vector: a local 11×11 window encoded over 4 binary channels (wall, danger, survivor, evacuation zone) for spatial perception, plus 6 global features — direction to the nearest survivor, direction to the evacuation zone, a carrying flag and the ratio of remaining survivors.',
      ],
    },
    highlights: {
      fr: [
        'MDP complet : espace d’états de 490 dimensions, 6 actions discrètes, transitions déterministes',
        'Politique hybride : un CNN pour la perception spatiale locale, un MLP pour les features globales',
        'Entraînement par REINFORCE (gradient de politique) en PyTorch',
        'Environnement interactif et rendu temps réel avec Pygame',
      ],
      en: [
        'Full MDP: 490-dimensional state space, 6 discrete actions, deterministic transitions',
        'Hybrid policy: a CNN for local spatial perception, an MLP for the global features',
        'Trained with REINFORCE (policy gradient) in PyTorch',
        'Interactive environment with real-time rendering in Pygame',
      ],
    },
    architecture: [
      {
        title: { fr: 'Environnement', en: 'Environment' },
        description: {
          fr: 'Grille 20×20 avec murs, dangers, survivants et zones d’évacuation.',
          en: '20×20 grid with walls, hazards, survivors and evacuation zones.',
        },
      },
      {
        title: { fr: 'Observation', en: 'Observation' },
        description: {
          fr: 'Fenêtre locale 11×11 sur 4 canaux (484 valeurs) + 6 features globales normalisées.',
          en: '11×11 local window over 4 channels (484 values) + 6 normalised global features.',
        },
      },
      {
        title: { fr: 'Politique CNN + MLP', en: 'CNN + MLP policy' },
        description: {
          fr: 'Le CNN traite la vision locale, le MLP les features globales, puis les deux fusionnent.',
          en: 'The CNN handles local vision, the MLP the global features, then both are merged.',
        },
      },
      {
        title: { fr: 'Entraînement REINFORCE', en: 'REINFORCE training' },
        description: {
          fr: 'Optimisation directe de la politique sur les retours d’épisodes complets.',
          en: 'Direct policy optimisation on full-episode returns.',
        },
      },
    ],
    metrics: [
      { value: '20×20', label: { fr: 'grille de jeu', en: 'game grid' } },
      { value: '490', label: { fr: 'dimensions d’observation', en: 'observation dimensions' } },
      { value: '6', label: { fr: 'actions discrètes', en: 'discrete actions' } },
    ],
    stack: ['PyTorch', 'Pygame', 'NumPy', 'REINFORCE', 'Python'],
    cardTags: ['PyTorch', 'Pygame', 'REINFORCE'],
    repoUrl: 'https://github.com/jaja07/Delivery-Game',
  },
  {
    slug: 'urban-crime-analysis',
    name: 'Urban Crime Analysis',
    tagline: {
      fr: 'Prévision spatio-temporelle de la criminalité à Chicago',
      en: 'Spatio-temporal crime forecasting in Chicago',
    },
    category: 'data',
    year: '2026',
    period: { fr: 'juin 2026', en: 'Jun 2026' },
    context: { fr: 'Projet data science — ECE Paris', en: 'Data science project — ECE Paris' },
    role: {
      fr: 'Nettoyage des données, feature engineering et comparaison de modèles.',
      en: 'Data cleaning, feature engineering and model comparison.',
    },
    summary: {
      fr: 'Identifier les zones et les créneaux à risque à Chicago pour aider une municipalité à répartir ses patrouilles là où elles comptent.',
      en: 'Identifying at-risk areas and time slots in Chicago to help a city allocate patrols where they matter.',
    },
    overview: {
      fr: [
        'Le projet part d’un cas d’usage concret de sécurité publique : une municipalité dispose de ressources limitées et doit décider où et quand les déployer.',
        'À partir du Chicago Crime Dataset, l’analyse détecte les points chauds spatiaux, met en évidence les motifs temporels (saisonnalité, jour de la semaine, heure de la journée), agrège les incidents en blocs spatio-temporels, puis compare plusieurs modèles pour prévoir le volume de crimes dans une zone et une fenêtre données.',
      ],
      en: [
        'The project starts from a concrete public safety use case: a city has limited resources and must decide where and when to deploy them.',
        'Using the Chicago Crime Dataset, the analysis detects spatial hotspots, surfaces temporal patterns (seasonality, day of week, hour of day), aggregates incidents into spatio-temporal blocks, then compares several models to forecast crime volume for a given area and time window.',
      ],
    },
    highlights: {
      fr: [
        'Détection des points chauds où les crimes se concentrent',
        'Analyse des motifs temporels : saisonnalité, jour de la semaine, heure',
        'Agrégation en blocs spatio-temporels pour estimer le volume de crimes',
        'Comparaison de modèles de prévision pour appuyer la planification des patrouilles',
      ],
      en: [
        'Detection of the hotspots where crimes concentrate',
        'Temporal pattern analysis: seasonality, day of week, hour of day',
        'Aggregation into spatio-temporal blocks to estimate crime volume',
        'Model comparison for forecasting, to support patrol planning',
      ],
    },
    architecture: [
      {
        title: { fr: 'Nettoyage', en: 'Cleaning' },
        description: {
          fr: 'Chargement, conversion des types et traitement des valeurs manquantes du dataset brut.',
          en: 'Loading, type conversion and missing value handling on the raw dataset.',
        },
      },
      {
        title: { fr: 'Analyse exploratoire', en: 'Exploratory analysis' },
        description: {
          fr: 'Points chauds spatiaux et motifs temporels par saison, jour et heure.',
          en: 'Spatial hotspots and temporal patterns by season, day and hour.',
        },
      },
      {
        title: { fr: 'Feature engineering', en: 'Feature engineering' },
        description: {
          fr: 'Agrégation des incidents en blocs spatio-temporels exploitables par les modèles.',
          en: 'Aggregation of incidents into spatio-temporal blocks the models can consume.',
        },
      },
      {
        title: { fr: 'Modélisation', en: 'Modelling' },
        description: {
          fr: 'Comparaison de modèles de régression pour prévoir le nombre de crimes.',
          en: 'Comparison of regression models to forecast the number of crimes.',
        },
      },
    ],
    stack: ['pandas', 'scikit-learn', 'NumPy', 'Matplotlib', 'Jupyter', 'uv'],
    cardTags: ['pandas', 'scikit-learn', 'Jupyter'],
    repoUrl: 'https://github.com/jaja07/Urban_crime_analysis',
  },
]

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug)
}
