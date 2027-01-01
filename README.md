# Olabanji Olaide

**AI research · Machine learning engineering · Python development**

I study multimodal and federated learning at the Network Intelligence and Innovation Lab (NI2Lab), Concordia University, and build Python tools for model evaluation, prediction services, and human review.

**Montréal · Seeking applied AI, ML engineering, and Python development opportunities in Canada · Open to relocation within Canada**

[Portfolio & case studies](https://olabanjiolaide.github.io/olabanjiolaide/) · [Download CV (PDF)](https://olabanjiolaide.github.io/olabanjiolaide/documents/Olabanji_Olaide_CV.pdf) · [LinkedIn](https://www.linkedin.com/in/olabanji-olaide-239104b0/) · [Email](mailto:olabanjiolaide@gmail.com)

## Selected engineering projects

### Trustworthy AI and ML systems

| Project | Engineering focus | Explore | Source |
| --- | --- | --- | --- |
| **Support Ticket AI** | Support classification, source-backed guidance, separate issue outcomes, and human handoff. Python · scikit-learn · FastAPI | [Try browser demo](https://olabanjiolaide.github.io/olabanjiolaide/support-ticket-demo.html) · [Case study](https://olabanjiolaide.github.io/olabanjiolaide/support-ticket-ai.html) | [Public repository](https://github.com/olabanjiolaide/support-ticket-ai) · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=support-ticket-ai) |
| **ML Production Lab** | Versioned inference, bounded request admission, workload experiments, a local operator dashboard, and rollback. Python · FastAPI · SQLite · Docker | [Try walkthrough](https://olabanjiolaide.github.io/olabanjiolaide/ml-production-demo.html) · [Case study](https://olabanjiolaide.github.io/olabanjiolaide/ml-production-lab.html) | Private · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=ml-production-lab) |

### Intelligent distributed systems

| Project | Engineering focus | Explore | Source |
| --- | --- | --- | --- |
| **Network Scheduler Lab** | Five scheduling baselines, dynamic clients, finite buffers/deadlines, reproducible A/B bundles, and exact replay. Python · Queueing · Scheduling | [Try walkthrough](https://olabanjiolaide.github.io/olabanjiolaide/network-scheduler-demo.html) · [Case study](https://olabanjiolaide.github.io/olabanjiolaide/network-scheduler-lab.html) | Private · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=network-scheduler-lab) |
| **Edge Sensor Monitor** | Sensor replay, statistical anomaly detection, persistent incidents, and review. Python · SQLite | [Try browser demo](https://olabanjiolaide.github.io/olabanjiolaide/edge-sensor-demo.html) · [Case study](https://olabanjiolaide.github.io/olabanjiolaide/edge-sensor-monitor.html) | Private · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=edge-sensor-monitor) |
| **Real-Time Data Platform** | Event-time windows, replay recovery and detector comparisons. Python · Kafka · Flink SQL · PostgreSQL | [Try demo](https://olabanjiolaide.github.io/olabanjiolaide/stream-demo.html) · [Case study](https://olabanjiolaide.github.io/olabanjiolaide/real-time-data-platform.html) · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=real-time-data-platform) | Private |
| **Cloud-Native ML Platform** | Shadow deployments, autoscaling and rollback. Kubernetes · Terraform · Prometheus · Grafana | [Try demo](https://olabanjiolaide.github.io/olabanjiolaide/release-demo.html) · [Case study](https://olabanjiolaide.github.io/olabanjiolaide/cloud-native-ml-platform.html) · [Watch video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=cloud-native-ml-platform) | Private |

### Human digital twins and applied research

| Project | Engineering focus | Explore | Source |
| --- | --- | --- | --- |
| **Wearable Twin Lab** | Wearable-data replay, participant-disjoint evaluation, and uncertainty diagnostics. Python · scikit-learn · Streamlit | [Try browser demo](https://olabanjiolaide.github.io/olabanjiolaide/wearable-twin-demo.html) · [Case study](https://olabanjiolaide.github.io/olabanjiolaide/wearable-twin-lab.html) | Private · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=wearable-twin-lab) |
| **Research Evidence Assistant** | Checks quotes against PDF pages and withholds answers when evidence is insufficient. Python · Document retrieval | [Case study](https://olabanjiolaide.github.io/olabanjiolaide/research-evidence-assistant.html) · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=research-evidence-assistant) | Private |

### Additional research prototypes

| Project | Engineering focus | Explore | Source |
| --- | --- | --- | --- |
| **TriDecept-MARL** | Defensive-policy comparisons, simulator adapters, action audits, and seeded evaluation. Python · CAGE-4 / CybORG | [Case study & recorded results](https://olabanjiolaide.github.io/olabanjiolaide/tridecept-marl.html) | Private · [Video](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html?project=tridecept-marl) |

[Watch all nine project videos](https://olabanjiolaide.github.io/olabanjiolaide/walkthroughs.html) · [Portfolio en français](https://olabanjiolaide.github.io/olabanjiolaide/?lang=fr)

**About the demos:** browser demos are separately authored walkthroughs. Most use fixed synthetic fixtures; the scheduling walkthrough computes examples in a small browser teaching model with 1–16 users. They do not run the private backends, hosted model inference, or connected devices. Private-project case studies share scope, selected screenshots, and limitations; source code and detailed experiment reports remain private.

## Current engineering work

- **ML Production Lab v0.3.0:** versioned deployment and rollback, bounded per-process prediction admission, configurable workloads, and a local read-only operator dashboard. Linux/Windows and HTTP/Docker verification are recorded.
- **Network Scheduler Lab v0.12.0:** dynamic client membership, heterogeneous profiles, finite buffers/deadlines, separate loss accounting, and reproducible A/B bundles. The earlier 600-run synthetic benchmark remains historical evidence.

- **Support Ticket AI v0.54:** source-backed local support conversations, issue outcomes, human handoff, knowledge eligibility/expiry checks, and reproducible knowledge-update evaluations. Demonstration policies; no live customer-account operations.
- **Edge Sensor Monitor:** temperature-only replay, unavailable-channel states, incident evidence review, and retention tools that preserve the source database.
- **Wearable Twin Lab:** replay, report comparison, and descriptive signal-quality diagnostics, alongside participant-disjoint development evaluation.

[Run Support Ticket AI locally](https://github.com/olabanjiolaide/support-ticket-ai/blob/main/docs/07-running-the-demo.md) · [Baseline evaluation](https://github.com/olabanjiolaide/support-ticket-ai/blob/main/docs/04-baseline-results.md)

## Evidence and limitations

ML Production Lab is a tested single-host deployment lab, with public hosting and distributed operation outside the verified scope. Network Scheduler Lab uses synthetic traffic and normalized resources; finite-horizon results do not establish physical-network performance or queue stability.

Support Ticket AI uses a synthetic baseline source and requires human review. Edge Sensor Monitor is a local statistical monitoring demonstrator with known detector limitations. Wearable Twin Lab is a development prototype with independent validation pending, not a clinical or live-device system. TriDecept's learning smoke test and frozen belief-gated pilot do not establish a consistent advantage over Analyse–Restore.

## Skills demonstrated

| Area | Engineering practice | Supporting work |
| --- | --- | --- |
| Python & APIs | Validated inputs, command-line tools, prediction services, and persistent records | [Support Ticket AI](https://github.com/olabanjiolaide/support-ticket-ai) |
| Machine learning & evaluation | Data preparation, baseline comparisons, calibration, and error analysis | [Wearable Twin Lab](https://olabanjiolaide.github.io/olabanjiolaide/wearable-twin-lab.html) |
| Monitoring & data workflows | Sensor replay, incident lifecycle, SQLite storage, and retention | [Edge Sensor Monitor](https://olabanjiolaide.github.io/olabanjiolaide/edge-sensor-monitor.html) |
| Simulation | Environment adapters, action-space audits, seeded runs, and checkpoint replay | [TriDecept-MARL](https://olabanjiolaide.github.io/olabanjiolaide/tridecept-marl.html) |
| Development workflow | Git, GitHub Actions, automated checks, reproducible setup, and technical documentation | [Support Ticket AI](https://github.com/olabanjiolaide/support-ticket-ai) |

## Research and experience

My research interests include multimodal learning, federated learning, privacy-aware edge AI, and resource-constrained distributed systems. My background includes research and teaching at Concordia University and a research and development internship at the University of Ibadan.

[Read my background](https://olabanjiolaide.github.io/olabanjiolaide/about.html) · [Discuss a role or collaboration](mailto:olabanjiolaide@gmail.com)
