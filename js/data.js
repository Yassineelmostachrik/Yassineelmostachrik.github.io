/*
  Données du portfolio — c'est le seul fichier à modifier pour ajouter un projet.

  Pour ajouter un projet : copie un bloc { ... } dans PROJECTS et change les valeurs.
    - category : un mot court (SOC, IA, Blockchain, CTF…). Les filtres sont créés automatiquement.
    - links    : optionnel. Exemple : [{ label: "Code source", url: "https://github.com/..." }]
    - bullets  : 2 à 4 phrases, ce que TU as fait (pas ce que fait l'outil).
*/

window.SITE = {
  github: "https://github.com/Yassineelmostachrik",
  linkedin: "https://www.linkedin.com/in/yassine-elmostachrik-81511935a",
  email: "yassineelmostachrik6@gmail.com",
};

window.PROJECTS = [
  {
    "title": {
      "fr": "Red Teaming et durcissement de conteneurs",
      "en": "Container red teaming and hardening"
    },
    "year": {
      "fr": "Nov. 2026 – présent",
      "en": "Nov. 2026 – present"
    },
    "category": "Red Team",
    "stack": [
      "Docker",
      "Linux",
      "Trivy"
    ],
    "bullets": {
      "fr": [
        "En trinôme : 4 scénarios d’évasion Docker et durcissement Linux.",
        "Vulnérabilités critiques et élevées Trivy passées de 69 à 0."
      ],
      "en": [
        "Team of three: 4 Docker escape scenarios and Linux hardening.",
        "Critical and high Trivy vulnerabilities brought down from 69 to 0."
      ]
    }
  },
  {
    "title": {
      "fr": "AutoPentest : agent IA de test d’intrusion",
      "en": "AutoPentest: AI penetration-testing agent"
    },
    "year": {
      "fr": "Déc. 2026",
      "en": "Dec. 2026"
    },
    "category": "IA",
    "stack": [
      "LangGraph",
      "Ollama",
      "Nmap",
      "Nikto"
    ],
    "bullets": {
      "fr": [
        "Agent de test d’intrusion, évalué sur une cible contrôlée.",
        "Liste blanche, validation humaine et journal d’audit."
      ],
      "en": [
        "Penetration-testing agent, evaluated on a controlled target.",
        "Allow-list, human approval and audit log."
      ]
    }
  },
  {
    "title": {
      "fr": "SOC : détection et supervision réseau",
      "en": "SOC: network detection and monitoring"
    },
    "year": {
      "fr": "2026",
      "en": "2026"
    },
    "category": "SOC",
    "stack": [
      "Wazuh",
      "Suricata",
      "Snort",
      "Kibana",
      "Zabbix"
    ],
    "bullets": {
      "fr": [
        "Détection et supervision réseau avec Wazuh, Suricata, Snort, Kibana et Zabbix.",
        "Validation sur scénarios simulés."
      ],
      "en": [
        "Network detection and monitoring with Wazuh, Suricata, Snort, Kibana and Zabbix.",
        "Validated on simulated scenarios."
      ]
    }
  },
  {
    "title": {
      "fr": "Digital Forensics : investigation Windows",
      "en": "Digital forensics: Windows investigation"
    },
    "year": {
      "fr": "2026",
      "en": "2026"
    },
    "category": "Forensique",
    "stack": [
      "Volatility 3",
      "MITRE ATT&CK"
    ],
    "bullets": {
      "fr": [
        "Analyse mémoire avec Volatility 3 et investigation disque.",
        "Persistance, chronologie, indicateurs de compromission et MITRE ATT&CK."
      ],
      "en": [
        "Memory analysis with Volatility 3 and disk investigation.",
        "Persistence, timeline, indicators of compromise and MITRE ATT&CK."
      ]
    }
  },
  {
    "title": {
      "fr": "PromptShield AI : protection de chatbot LLM",
      "en": "PromptShield AI: LLM chatbot protection"
    },
    "year": {
      "fr": "Déc. 2026",
      "en": "Dec. 2026"
    },
    "category": "IA",
    "stack": [
      "Python",
      "SVM",
      "FastAPI",
      "Streamlit"
    ],
    "bullets": {
      "fr": [
        "Détection de prompt injection par règles et SVM.",
        "API FastAPI, interface Streamlit et 54 tests automatisés."
      ],
      "en": [
        "Prompt injection detection using rules and an SVM.",
        "FastAPI API, Streamlit interface and 54 automated tests."
      ]
    }
  },
  {
    "title": {
      "fr": "AI Cyber Shield : passerelle mail anti-spam",
      "en": "AI Cyber Shield: anti-spam mail gateway"
    },
    "year": {
      "fr": "2026",
      "en": "2026"
    },
    "category": "IA",
    "stack": [
      "Python",
      "FastAPI",
      "BERT",
      "JWT",
      "React",
      "PostgreSQL",
      "Docker"
    ],
    "bullets": {
      "fr": [
        "Passerelle anti-spam basée sur BERT : précision 97,8 %, score F1 0,976.",
        "JWT, interface React et PostgreSQL sur 4 conteneurs Docker."
      ],
      "en": [
        "BERT-based anti-spam gateway: 97.8% precision, 0.976 F1 score.",
        "JWT, React interface and PostgreSQL across 4 Docker containers."
      ]
    }
  },
  {
    "title": {
      "fr": "MedChain : rendez-vous médicaux sur la blockchain",
      "en": "MedChain: medical appointments on the blockchain"
    },
    "year": {
      "fr": "2026",
      "en": "2026"
    },
    "category": "Blockchain",
    "stack": [
      "Solidity",
      "React.js",
      "Web3.js",
      "MetaMask",
      "Ganache"
    ],
    "bullets": {
      "fr": [
        "Application décentralisée pour gérer les rendez-vous médicaux.",
        "Smart contract Solidity avec gestion des rôles, tests sur Ganache."
      ],
      "en": [
        "Decentralised app to manage medical appointments.",
        "Solidity smart contract with role management, tested on Ganache."
      ]
    }
  },
  {
    "title": {
      "fr": "CTF et serious games",
      "en": "CTFs and serious games"
    },
    "year": {
      "fr": "2025–2026",
      "en": "2025–2026"
    },
    "category": "CTF",
    "stack": [
      "ctf.cyber.ma",
      "CTF ENSI 2026",
      "KASBAH EMSI"
    ],
    "bullets": {
      "fr": [
        "10 challenges résolus (web, reverse, forensic).",
        "SQLi, IDOR, tokens Flask, désérialisation Pickle, RCE, bypass de sandbox AST."
      ],
      "en": [
        "10 challenges solved (web, reverse, forensics).",
        "SQLi, IDOR, Flask tokens, Pickle deserialisation, RCE, AST sandbox bypass."
      ]
    }
  }
];
/* Tactiques MITRE ATT&CK (matrice Enterprise). `lit` = couvert par une règle que j'ai écrite. */
window.ATTACK = [
  { id: "TA0043", name: "Recon­naissance" }, // ­ = coupure possible pour tenir dans la colonne
  { id: "TA0042", name: "Resource Development" },
  { id: "TA0001", name: "Initial Access" },
  { id: "TA0002", name: "Execution" },
  { id: "TA0003", name: "Persistence" },
  { id: "TA0004", name: "Privilege Escalation" },
  { id: "TA0005", name: "Defense Evasion" },
  { id: "TA0006", name: "Credential Access", lit: { id: "T1110", name: "Brute Force", note: "brute-force SSH" } },
  { id: "TA0007", name: "Discovery", lit: { id: "T1046", name: "Network Service Discovery", note: "scans réseau" } },
  { id: "TA0008", name: "Lateral Movement" },
  { id: "TA0009", name: "Collection" },
  { id: "TA0011", name: "Command and Control" },
  { id: "TA0010", name: "Exfiltration" },
  { id: "TA0040", name: "Impact" },
];
