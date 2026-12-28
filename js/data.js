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
    },
    "details": {
      "fr": [
        [
          "Contexte",
          [
            "Projet de fin d’année en trinôme : casser l’isolation d’un laboratoire Docker (WSL Ubuntu), puis la renforcer et mesurer le gain."
          ]
        ],
        [
          "Réalisation",
          [
            "4 scénarios d’évasion : socket Docker monté, mode privilégié, namespace PID de l’hôte avec SYS_PTRACE, volume racine monté.",
            "Durcissement : profil seccomp, userns-remap, cap_drop ALL, no-new-privileges, lecture seule, limites cgroups.",
            "Segmentation réseau, modèle de menaces STRIDE / DREAD et politique en code (OPA / Conftest)."
          ]
        ],
        [
          "Mon rôle",
          [
            "Détection à l’exécution avec auditd, CI/CD sécurisé et tests de non-régression."
          ]
        ],
        [
          "Résultats",
          [
            "CVE critiques et élevées (Trivy) de l’image : de 69 à 0 après durcissement."
          ]
        ]
      ],
      "en": [
        [
          "Context",
          [
            "Final-year team project of three: break the isolation of a Docker lab (WSL Ubuntu), then harden it and measure the gain."
          ]
        ],
        [
          "What was done",
          [
            "4 escape scenarios: mounted Docker socket, privileged mode, host PID namespace with SYS_PTRACE, mounted root volume.",
            "Hardening: seccomp profile, userns-remap, cap_drop ALL, no-new-privileges, read-only filesystems, cgroup limits.",
            "Network segmentation, STRIDE / DREAD threat model and policy as code (OPA / Conftest)."
          ]
        ],
        [
          "My role",
          [
            "Runtime detection with auditd, secured CI/CD and non-regression tests."
          ]
        ],
        [
          "Results",
          [
            "Critical and high CVEs (Trivy) in the image: from 69 to 0 after hardening."
          ]
        ]
      ]
    },
    "link": "https://github.com/ilias-larabi/pfa-cross-vm-container-escape-"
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
    },
    "details": {
      "fr": [
        [
          "Contexte",
          [
            "Projet du module Ethical Hacking en trinôme. L’agent travaille dans un laboratoire isolé : il détecte et documente, sans outil d’exploitation."
          ]
        ],
        [
          "Réalisation",
          [
            "Agent LangGraph qui pilote Nmap, WhatWeb et Nikto, avec un LLM local (Ollama) et un planificateur à règles.",
            "Liste blanche, validation humaine, kill switch et journal d’audit chaîné par SHA-256."
          ]
        ],
        [
          "Mon rôle",
          [
            "Rapport, présentation et vidéo de démonstration."
          ]
        ]
      ],
      "en": [
        [
          "Context",
          [
            "Ethical Hacking course project, team of three. The agent works in an isolated lab: it detects and documents, with no exploitation tool."
          ]
        ],
        [
          "What was done",
          [
            "LangGraph agent driving Nmap, WhatWeb and Nikto, with a local LLM (Ollama) and a rule-based planner.",
            "Allow-list, human approval, kill switch and SHA-256 chained audit log."
          ]
        ],
        [
          "My role",
          [
            "Report, slides and demo video."
          ]
        ]
      ]
    },
    "link": "https://github.com/ilias-larabi/autopentest-agent"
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
    },
    "details": {
      "fr": [
        [
          "Réalisation",
          [
            "Détection et supervision réseau avec Wazuh, Suricata, Snort, Kibana et Zabbix."
          ]
        ],
        [
          "Résultats",
          [
            "Détections validées sur des scénarios simulés."
          ]
        ]
      ],
      "en": [
        [
          "What was done",
          [
            "Network detection and monitoring with Wazuh, Suricata, Snort, Kibana and Zabbix."
          ]
        ],
        [
          "Results",
          [
            "Detections validated on simulated scenarios."
          ]
        ]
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
    },
    "details": {
      "fr": [
        [
          "Réalisation",
          [
            "Analyse de la mémoire avec Volatility 3 et investigation du disque d’un poste Windows."
          ]
        ],
        [
          "Axes d’analyse",
          [
            "Mécanismes de persistance et chronologie des événements.",
            "Indicateurs de compromission et correspondance MITRE ATT&CK."
          ]
        ]
      ],
      "en": [
        [
          "What was done",
          [
            "Memory analysis with Volatility 3 and disk investigation of a Windows host."
          ]
        ],
        [
          "Analysis areas",
          [
            "Persistence mechanisms and event timeline.",
            "Indicators of compromise and MITRE ATT&CK mapping."
          ]
        ]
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
    },
    "details": {
      "fr": [
        [
          "Contexte",
          [
            "Protéger un chatbot basé sur un LLM contre l’injection de prompt."
          ]
        ],
        [
          "Réalisation",
          [
            "Détection par règles et classifieur SVM.",
            "API FastAPI et interface Streamlit."
          ]
        ],
        [
          "Résultats",
          [
            "54 tests automatisés."
          ]
        ]
      ],
      "en": [
        [
          "Context",
          [
            "Protect an LLM-based chatbot against prompt injection."
          ]
        ],
        [
          "What was done",
          [
            "Detection using rules and an SVM classifier.",
            "FastAPI API and Streamlit interface."
          ]
        ],
        [
          "Results",
          [
            "54 automated tests."
          ]
        ]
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
    },
    "details": {
      "fr": [
        [
          "Contexte",
          [
            "Passerelle qui détecte et bloque les e-mails indésirables."
          ]
        ],
        [
          "Réalisation",
          [
            "Modèle BERT affiné, filtre Milter Python relié à Sendmail et API FastAPI avec JWT.",
            "Tableau de bord React / TypeScript, PostgreSQL, 4 conteneurs Docker."
          ]
        ],
        [
          "Résultats",
          [
            "Précision 97,8 %, score F1 0,976."
          ]
        ]
      ],
      "en": [
        [
          "Context",
          [
            "A gateway that detects and blocks unwanted email."
          ]
        ],
        [
          "What was done",
          [
            "Fine-tuned BERT model, Python Milter filter connected to Sendmail, and a FastAPI API with JWT.",
            "React / TypeScript dashboard, PostgreSQL, 4 Docker containers."
          ]
        ],
        [
          "Results",
          [
            "97.8% precision, 0.976 F1 score."
          ]
        ]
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
    },
    "details": {
      "fr": [
        [
          "Contexte",
          [
            "Application décentralisée pour gérer les rendez-vous médicaux."
          ]
        ],
        [
          "Réalisation",
          [
            "Smart contract Solidity avec rôles (médecin, patient, administrateur), statuts et modificateurs de sécurité.",
            "Intégration de MetaMask via Web3.js, tests sur Ganache."
          ]
        ]
      ],
      "en": [
        [
          "Context",
          [
            "Decentralised application to manage medical appointments."
          ]
        ],
        [
          "What was done",
          [
            "Solidity smart contract with roles (doctor, patient, admin), statuses and security modifiers.",
            "MetaMask integration through Web3.js, tested on Ganache."
          ]
        ]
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
    },
    "details": {
      "fr": [
        [
          "Résultats",
          [
            "10 challenges résolus : SQLi, IDOR, tokens Flask, désérialisation Pickle, RCE, bypass de sandbox AST.",
            "KASBAH EMSI : serious game de gestion de crise cyber avec CyberSup."
          ]
        ]
      ],
      "en": [
        [
          "Results",
          [
            "10 challenges solved: SQLi, IDOR, Flask tokens, Pickle deserialisation, RCE, AST sandbox bypass.",
            "KASBAH EMSI: cyber crisis management serious game with CyberSup."
          ]
        ]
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
