---
title: "Video games are being used to thwart swarms of agentic hackers"
description: "How partnering with scientists and game devs can turn agentic swarms into a force multiplier for humanity."
pubDate: 2026-12-15
# updatedDate: 2026-12-15
# ogImage: images/video-games-are-being-used-to-thwart-swarms-of-agentic-hackers/cover.png
tags: ["general"]
# pinned: true
draft: true
---

research to read through and create a solid blog post.

Here is a structured blog outline designed for you to drop your own voice, humor, and technical takes into, paired with the primary research papers, developer write-ups, and press releases you can link directly in your post.

---

### Blog Post Outline: Weaponizing Tarpits & Compute Laundering

#### 1. The Hook: The LinkedIn Hot Take & The Tarpit Problem

* **Setup:** Reference the recent security hot take about dropping interactive games/puzzles in front of autonomous offensive AI agents to stall them and drain their API credits.
* **The Critique:** Traditional tarpits (like endless SSH tarpits or LLM-generated synthetic maze pages) just burn electricity to produce digital landfill. It’s petty, hilarious, and mildly effective—but completely wasteful.
* **The Thesis:** What if, instead of serving an attacking agent meaningless noise, we route its inference loop through real, unsolved scientific optimization problems before handing it a `403`?

#### 2. Case Study: How *Borderlands 3* Tricked Millions of Gamers Into Doing Bioinformatics

* **The Setup:** Introduce the April 2020 *Borderlands Science* arcade cabinet inside Doctor Tannis’s infirmary on *Sanctuary III*.
* **The Problem It Solved:** Automated algorithms choke on noisy **Multiple Sequence Alignment (MSA)** for 16S rRNA gut bacteria data—introducing subtle errors when mapping evolutionary trees.
* **The Game Loop:** Colored bricks (`A`, `T`, `C`, `G`), limited gap tokens, and in-game loot/XP boosters. Players didn't need a PhD in genomics; they just played a match-style puzzle game.
* **The Payoff:** Over **4.5M+ players** (now 6M+) solved **135M+ puzzles**—collecting **5x more data in half a day** than McGill’s standalone *Phylo* game gathered in 10 years—leading to peer-reviewed discoveries in *Nature Biotechnology* and a late-2026 *iMeta* study that trained AI agents on ~20,000 players' strategies to identify gut bacteria (*Alistipes* and *Pseudoruminococcus*) linked to Inflammatory Bowel Disease (IBD).

#### 3. Translating "Citizen Science" to "Adversarial Compute Laundering"

* **The Architecture Parallel:**
* *Borderlands Science:* McGill / UC San Diego → **MMOS API bridge** → Gearbox game UI → Human reward loop (loot drops).
* *Adversarial Tarpit:* Research dataset / NP-hard problem → **Reverse-proxy challenge middleware** → Fake vulnerable endpoint / multi-step auth puzzle → Attacker reward loop (breadcrumbs of synthetic "progress" so the agent stays on the hook).


* **Why Agentic Attackers Are Prime Targets:** Unlike deterministic scripts that fail fast on unexpected responses, autonomous LLM agents have persistent reasoning loops, tool-calling retries, and a compulsion to "solve" whatever state machine is in front of them—especially if the response mimics a misconfigured app or a solvable client-side puzzle.

#### 4. Practical Reality Check (Keeping It Grounded)

* **What Actually Works vs. What’s Just Fun Theory:**
* *Verification bottleneck:* In *Borderlands Science*, millions of players solved overlapping chunks so consensus filtered out bad answers. An attacker's agent might hallucinate or brute-force garbage—so any task has to be **asymmetric** (hard to solve, trivial to verify, like SAT-solving, protein folding energy minimization, or consensus-checked alignment chunks).
* *Cost asymmetry:* You don't need to cure cancer on the perimeter; even forcing an automated recon agent to burn $5–$20 of frontier-model reasoning tokens per IP before getting blocked flips the asymmetric economics of automated scanning.


* **Closing Punchline:** Tie it back to the dual-post strategy—short, punchy takeaway for LinkedIn driving traffic to the deep dive on `0xpatti.dev`.

---

### Primary Sources & Citations to Link in Your Post

**1. The Original Peer-Reviewed Study (2024/2025)**

* **Paper:** *"Improving microbial phylogeny with citizen science within a mass-market video game"* — Roman Sarrazin-Gendron, Rob Knight, Attila Szantner, Jérôme Waldispühl, et al., published in *Nature Biotechnology* (2024/2025).
* **Links:** [PubMed Abstract (PMID: 38622344)](https://pubmed.ncbi.nlm.nih.gov/38622344/) | [Nature Biotechnology Research Briefing](https://www.nature.com/articles/s41587-024-02203-5)

**2. The 2026 AI-Agent Follow-Up Study**

* **Paper:** *"AI-augmented citizen science alignments enable phylogeny-aware, clade-resolved analysis of the human gut microbiome at population scale"* — Parham Ghasemloo Gheidari, Rob Knight, Jérôme Waldispühl, et al., published in *iMeta* (November 30, 2026; DOI: `10.1002/imt2.70181`).
* **Links:** [PubMed Entry (PMID: 43115711)](https://pubmed.ncbi.nlm.nih.gov/43115711/) | [UC San Diego News Release](https://today.ucsd.edu/story/bacteria-linked-to-inflammatory-bowel-disease-identified-with-help-from-millions-of-gamers) | [The Scientist Coverage](https://www.the-scientist.com/ai-powered-citizen-science-project-helps-map-the-human-gut-microbiome-75369)

**3. Behind-the-Scenes Development & Architecture**

* **Developer Story:** [Springer Nature Research Communities — *"The Making of Borderlands Science"](https://communities.springernature.com/posts/the-making-of-borderlands-science)* (written by Jérôme Waldispühl & the Gearbox Québec team on how they translated DNA alignment into an arcade cabinet).
* **Impact Summary:** [Gearbox / 2K Newsroom — *"4.5M Players Advance Biomedical Research"](https://2k.com/studios/gearbox/news/borderlands-science-biomedical-research-impact/)*.
