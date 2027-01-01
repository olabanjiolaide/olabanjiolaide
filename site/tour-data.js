window.portfolioTours = {
  "ml-production-lab": {
    "name": "ML Production Lab",
    "demo": "ml-production-demo",
    "en": {
      "title": "Model deployment and rollback",
      "result": "The local lab supports a gradual rollout. In a 12-request test, three requests reached the candidate. After a simulated failure, all 12 went to the fallback model. This video shows a separate manual rollback example.",
      "steps": [
        "The candidate fails validation. Model A stays active.",
        "Promote model B and check its version in the response.",
        "An alert flags a regression. Model B is still active.",
        "Record the reason and restore model A manually."
      ]
    },
    "fr": {
      "title": "Déploiement et restauration de modèles",
      "result": "Le laboratoire permet un déploiement progressif. Lors d’un essai, le nouveau modèle a traité 3 requêtes sur 12. Après une panne simulée, le modèle de secours a traité les 12 requêtes. La vidéo illustre une restauration manuelle distincte.",
      "steps": [
        "Le candidat échoue à la validation. Le modèle A reste actif.",
        "Activez le modèle B et vérifiez sa version dans la réponse.",
        "Une alerte signale une régression. Le modèle B reste actif.",
        "Consignez la raison et réactivez le modèle A manuellement."
      ]
    }
  },
  "network-scheduler-lab": {
    "name": "Network Scheduler Lab",
    "demo": "network-scheduler-demo",
    "en": {
      "title": "Scheduling under changing demand",
      "result": "In a 560-run study, capacity mattered as much as the choice of comparison. With bursty traffic and 128 user IDs, round robin delivered 2.94% of packets at fixed capacity and 87.92% with scaled capacity. The browser model covers 1–16 users.",
      "steps": [
        "Compare two policies with four users and steady traffic.",
        "Switch to 16 users and bursty traffic. Run both policies again.",
        "Read completion and backlog together. The queue grows.",
        "Pause at slot 60 to compare each user’s remaining queue."
      ]
    },
    "fr": {
      "title": "Ordonnancement sous charge variable",
      "result": "L’étude comporte 560 simulations. Pour un trafic en rafales et 128 identifiants, la politique cyclique a livré 2,94 % des paquets à capacité fixe et 87,92 % lorsque la capacité augmentait avec la charge. La démo couvre de 1 à 16 utilisateurs.",
      "steps": [
        "Comparez deux politiques avec quatre utilisateurs et un trafic régulier.",
        "Passez à 16 utilisateurs et à un trafic en rafales. Relancez les deux politiques.",
        "Examinez le taux de traitement et la file d’attente qui s’allonge.",
        "Au créneau 60, comparez les files restantes de chaque utilisateur."
      ]
    }
  },
  "support-ticket-ai": {
    "name": "Support Ticket AI",
    "demo": "support-ticket-demo",
    "en": {
      "title": "Human review of multi-issue requests",
      "result": "On 44 hand-written test requests, the classifier matched 17 of 22 English labels and 6 of 22 French labels. This small diagnostic shows why requests in French still need review. The demo uses scripted examples.",
      "steps": [
        "A customer cannot sign in and reports a duplicate charge.",
        "The example withholds a label because two needs remain open.",
        "Keep the case open and note both issues for the reviewer.",
        "Save the review and inspect the record in this session."
      ]
    },
    "fr": {
      "title": "Révision humaine des demandes multiples",
      "result": "Sur 44 demandes rédigées à la main, le modèle a trouvé la catégorie attendue dans 17 cas sur 22 en anglais et 6 sur 22 en français. Ce petit essai souligne l’importance de la révision humaine en français. La démo utilise des exemples prédéfinis.",
      "steps": [
        "Un client signale un accès bloqué et une double facturation.",
        "La démo ne propose aucune catégorie unique pour ces deux problèmes.",
        "Gardez le dossier ouvert et notez les deux problèmes à examiner.",
        "Enregistrez la révision et consultez le dossier de cette session."
      ]
    }
  },
  "edge-sensor-monitor": {
    "name": "Edge Sensor Monitor",
    "demo": "edge-sensor-demo",
    "en": {
      "title": "Incident detection and recovery",
      "result": "I compared 180 synthetic runs with 1, 16 and 100 devices. A gap lasting 45 time steps could hide the entire fault. Missing data needs its own warning because a silent sensor cannot confirm recovery.",
      "steps": [
        "The synthetic sensor reads 26 °C, below the 30 °C threshold.",
        "A reading of 34 °C triggers an incident.",
        "Acknowledging the event records review. The fault is still active.",
        "Later readings confirm recovery. The event stays in the log."
      ]
    },
    "fr": {
      "title": "Détection et suivi des incidents",
      "result": "J’ai comparé 180 simulations avec 1, 16 et 100 appareils. Une interruption de 45 pas de temps pouvait masquer toute la panne. Une alerte distincte est nécessaire car un capteur silencieux ne permet pas de confirmer le retour à la normale.",
      "steps": [
        "Le capteur simulé indique 26 °C, sous le seuil de 30 °C.",
        "Une valeur de 34 °C déclenche un incident.",
        "L’accusé de réception confirme la lecture. L’incident reste actif.",
        "Les mesures suivantes confirment le rétablissement. Le journal conserve l’événement."
      ]
    }
  },
  "wearable-twin-lab": {
    "name": "Wearable Twin Lab",
    "demo": "wearable-twin-demo",
    "en": {
      "title": "Confidence and missing observations",
      "result": "In a synthetic test of 432 windows across 12 participants, pooled calibration error was 6.34%. Averaging errors by participant gave 14.55%. Combining observations can hide individual differences. This is a research demonstration with no clinical use.",
      "steps": [
        "A probability of 0.18 gives 82% confidence in this example.",
        "At 0.47, confidence falls below the 65% threshold.",
        "Raise the gate to 90%. Even 85% confidence is now too low.",
        "A missing window has no probability. Withhold the result."
      ]
    },
    "fr": {
      "title": "Confiance et observations manquantes",
      "result": "Sur 432 fenêtres simulées pour 12 participants, l’erreur de calibration globale était de 6,34 %. La moyenne des erreurs individuelles atteignait 14,55 %. Regrouper les observations peut masquer ces écarts. Cette démonstration de recherche n’a aucun usage clinique.",
      "steps": [
        "Une probabilité de 0,18 donne ici un niveau de confiance de 82 %.",
        "À 0,47, la confiance passe sous le seuil de 65 %.",
        "Relevez le seuil à 90 %. Même une confiance de 85 % ne suffit plus.",
        "Une fenêtre manquante ne fournit aucune probabilité. Le résultat est suspendu."
      ]
    }
  },
  "research-evidence-assistant": {
    "name": "Research Evidence Assistant",
    "demo": "research-evidence-demo",
    "en": {
      "title": "Checking citations against PDF pages",
      "result": "On a five-paper development set, all 58 citations matched their source text. Only 15 of 20 answerable questions returned the reference page. A quote can be accurate while the answer misses the evidence the reader needs.",
      "steps": [
        "Ask how long the trial lasted in a fictional paper.",
        "Page 3 states that the trial ran for six weeks.",
        "Now ask why it ended. The same passage gives no reason.",
        "Report insufficient evidence instead of guessing the cause."
      ]
    },
    "fr": {
      "title": "Vérification des citations dans les PDF",
      "result": "Sur cinq articles de développement, les 58 citations correspondaient au texte source. Pour 15 des 20 questions ayant une réponse, le système a retrouvé la page attendue. Une citation exacte peut donc rester insuffisante.",
      "steps": [
        "Demandez combien de temps a duré l’essai dans cet article fictif.",
        "La page 3 indique que l’essai a duré six semaines.",
        "Demandez ensuite pourquoi il a pris fin. Le passage ne le précise pas.",
        "Signalez le manque de preuves sans inventer de cause."
      ]
    }
  },
  "tridecept-marl": {
    "name": "TriDecept-MARL",
    "demo": "",
    "en": {
      "title": "Interpreting paired simulation results",
      "result": "A pilot compared defensive policies under matching random seeds. Nine pairs tied and one produced a difference of +88. The small sample calls for more independent runs before drawing conclusions about performance.",
      "steps": [
        "Pair ten simulation runs by random seed.",
        "Nine pairs tie. One pair shows a gain of 88.",
        "The mean gain of 8.8 comes entirely from that one pair.",
        "In a separate test, training produced four ties in four comparisons."
      ]
    },
    "fr": {
      "title": "Interprétation des simulations appariées",
      "result": "Une étude pilote a comparé des politiques défensives avec les mêmes graines aléatoires. Neuf paires ont donné une égalité et une seule a produit un écart de +88. Il faut davantage d’essais indépendants pour conclure.",
      "steps": [
        "Appariez dix simulations selon la graine aléatoire.",
        "Neuf paires sont à égalité. Une seule affiche un gain de 88.",
        "Cette seule paire explique la totalité du gain moyen de 8,8.",
        "Lors d’un autre essai, les modèles entraîné et initial ont fait égalité quatre fois."
      ]
    }
  },
  "real-time-data-platform": {
    "name": "Real-Time Data Platform",
    "demo": "stream-demo",
    "bilingual": true,
    "en": {
      "title": "Tracking sensor changes and replaying a batch",
      "result": "The dashboard compares a 35 °C threshold, a density model and a per-device baseline. In 100 slow warming trials the density model detected 99 events and the baseline method detected 53. Across 1,300 normal readings the methods raised 15 and zero false alarms respectively. These are synthetic trials.",
      "steps": [
        "Start with 32 devices. Twelve batches give 384 readings.",
        "Watch the peak rise while it stays below 35 °C.",
        "Switch to 128 devices and a heat burst. Check the alerts.",
        "Replay the last batch. Only the duplicate count increases."
      ]
    },
    "fr": {
      "title": "Suivi des capteurs et traitement des doublons",
      "result": "Le tableau de bord compare un seuil de 35 °C, un modèle de densité et une référence propre à chaque appareil. Sur 100 hausses lentes simulées, le modèle en a détecté 99 et la méthode de référence 53. Sur 1 300 relevés normaux, ces méthodes ont déclenché respectivement 15 et zéro fausse alerte.",
      "steps": [
        "Avec 32 appareils, douze lots donnent 384 relevés.",
        "Le maximum augmente tout en restant sous les 35 °C.",
        "Passez à 128 appareils et simulez un pic de chaleur.",
        "Renvoyez le lot. Seul le nombre de doublons augmente."
      ]
    }
  },
  "cloud-native-ml-platform": {
    "name": "Cloud-Native ML Platform",
    "demo": "release-demo",
    "bilingual": true,
    "en": {
      "title": "Should a faster model ship if it makes more mistakes?",
      "result": "On the same 45 Iris samples, the four-feature model classified 41 correctly and the one-feature model classified 30. The release policy rejected the weaker candidate. Latency in the browser is simulated.",
      "steps": [
        "All four measurements give 41 correct predictions out of 45.",
        "Select a missed flower to compare its label and prediction.",
        "Use sepal length alone. Accuracy falls below the 90% minimum.",
        "Restore all features. A simulated 320 ms exceeds the 250 ms limit."
      ]
    },
    "fr": {
      "title": "Faut-il déployer un modèle plus rapide qui fait plus d’erreurs ?",
      "result": "Sur les mêmes 45 iris, le modèle à quatre mesures a obtenu 41 bonnes réponses, contre 30 avec une seule mesure. Le système a écarté le second modèle. La latence est simulée dans le navigateur.",
      "steps": [
        "Avec quatre mesures, le modèle classe correctement 41 iris sur 45.",
        "Sélectionnez une erreur pour comparer la prédiction à l’espèce réelle.",
        "Avec la seule longueur du sépale, le taux passe sous le seuil de 90 %.",
        "Rétablissez les quatre mesures. Les 320 ms simulées dépassent la limite de 250 ms."
      ]
    }
  }
};
