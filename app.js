const guests = window.womenInQuantumData || [];
const GROUPS = [
  { id: "women-in-quantum", gridId: "women-portrait-grid" }
];

const portraitGrids = Object.fromEntries(
  GROUPS.map((group) => [group.id, document.getElementById(group.gridId)])
);
const detailEmpty = document.getElementById("detail-empty");
const featureCard = document.getElementById("feature-card");
const featureName = document.getElementById("feature-name");
const featureRole = document.getElementById("feature-role");
const featureCompany = document.getElementById("feature-company");
const featureQuote = document.getElementById("feature-quote");
const featureReleaseNote = document.getElementById("feature-release-note");
const featureLinkedin = document.getElementById("feature-linkedin");
const featureTranscript = document.getElementById("feature-transcript");
const featureMediaGrid = document.getElementById("feature-media-grid");
const featureEpisodeLink = document.getElementById("feature-episode-link");
const featureInfoLabel = document.getElementById("feature-info-label");
const featureInfoSlot = document.getElementById("feature-info-slot");
const featureEpisode = document.getElementById("feature-episode");
const featureFocus = document.getElementById("feature-focus");
const themeOverview = document.getElementById("theme-overview");
const themeMap = document.getElementById("theme-map");
const themeMapReset = document.getElementById("theme-map-reset");
const themeDetailTitle = document.getElementById("theme-detail-title");
const themeDetailSummary = document.getElementById("theme-detail-summary");
const themeDetailEpisodes = document.getElementById("theme-detail-episodes");
const themeDetailThemes = document.getElementById("theme-detail-themes");

let activeGuestId = "";

const transcriptClusters = [
  {
    id: "career-paths",
    title: "Career Pathways",
    summary: "Across the series, guests return to non-linear careers, stepping into quantum from adjacent disciplines, and learning in public rather than waiting for perfect credentials.",
    themeFamily: "career",
    themes: ["Career pivots", "Interdisciplinary paths", "Commercial translation"],
    guestIds: ["anna-beata-hedegaard", "sabine-mehr", "sara-metwalli", "petra-soderling", "jennifer-prendki", "sierra-clouse", "sahar-hejazi", "noelle-ibrahim", "bruna-shinohara", "harshitta-gandhi", "rachel-noek", "karuna-anna-sajeevan", "alicia-welden", "danica-marsden", "marina-walt", "maria-gragera-garces", "mariia-mykhailova", "kobra-mahdavipour"]
  },
  {
    id: "human-signals",
    title: "Human Signals",
    summary: "The conversations repeatedly center confidence, curiosity, leadership, and the practical challenge of sustaining ambition without losing the human part of the work.",
    themeFamily: "human",
    themes: ["Curiosity", "Confidence", "Leadership", "Community", "Mentorship"],
    guestIds: ["anna-beata-hedegaard", "devika-mehra", "sabine-mehr", "jennifer-prendki", "sierra-clouse", "sahar-hejazi", "noelle-ibrahim", "bruna-shinohara", "harshitta-gandhi", "rachel-noek", "sahar-ben-rached", "olga-mamlyga", "karuna-anna-sajeevan", "louise-davey", "ria-chakraborty", "danica-marsden", "marina-walt", "maria-gragera-garces", "mariia-mykhailova", "kobra-mahdavipour"]
  },
  {
    id: "technical-signals",
    title: "Technical Signals",
    summary: "A second cluster connects applied themes such as networking, security, useful infrastructure, and making quantum approachable beyond pure research settings.",
    themeFamily: "technical",
    themes: ["Security by design", "Quantum networking", "Accessibility", "Applied infrastructure", "Real-world translation"],
    guestIds: ["devika-mehra", "marie-eve-boulonger", "petra-soderling", "sara-metwalli", "sahar-hejazi", "noelle-ibrahim", "bruna-shinohara", "harshitta-gandhi", "sahar-ben-rached", "rachel-noek", "olga-mamlyga", "louise-davey", "alicia-welden", "ria-chakraborty", "danica-marsden", "marina-walt", "maria-gragera-garces", "mariia-mykhailova", "kobra-mahdavipour"]
  }
];

const transcriptNodes = [
  {
    id: "episode-1",
    type: "episode",
    guestId: "anna-beata-hedegaard",
    guestName: "Anna Beata Hedegaard",
    label: "Episode 1",
    subtitle: "Fearless curiosity and human-centered leadership",
    left: 50,
    top: 10,
    themes: ["curiosity", "leadership", "accessibility"],
    detailSummary: "Anna Beata anchors the map around fearless curiosity, human-centered leadership, and making quantum feel navigable for people entering from different backgrounds."
  },
  {
    id: "episode-2",
    type: "episode",
    guestId: "devika-mehra",
    guestName: "Devika Mehra",
    label: "Episode 2",
    subtitle: "Confidence, resilience, and security-first thinking",
    left: 66,
    top: 14,
    themes: ["confidence", "leadership", "security"],
    detailSummary: "Devika links the human side of confidence and resilience to a more infrastructure-oriented conversation about building secure systems from the start."
  },
  {
    id: "episode-3",
    type: "episode",
    guestId: "sabine-mehr",
    guestName: "Sabine Mehr",
    label: "Episode 3",
    subtitle: "Bridging business, engineering, and family life",
    left: 78,
    top: 26,
    themes: ["career-pivots", "leadership", "community"],
    detailSummary: "Sabine’s episode reinforces that quantum careers can sit at the intersection of business, engineering, and real-life tradeoffs, not just research credentials."
  },
  {
    id: "episode-4",
    type: "episode",
    guestId: "sara-metwalli",
    guestName: "Sara Metwalli",
    label: "Episode 4",
    subtitle: "Breaking in through curiosity, coding, and applications",
    left: 78,
    top: 42,
    themes: ["accessibility", "career-pivots", "applied-infrastructure"],
    detailSummary: "Sara pushes the graph toward practical access: entering through engineering, learning by doing, and connecting abstract quantum ideas to real applications."
  },
  {
    id: "episode-5",
    type: "episode",
    guestId: "jennifer-prendki",
    guestName: "Jennifer Prendki, PhD",
    label: "Episode 5",
    subtitle: "Confidence, leadership, and ignoring the noise",
    left: 76,
    top: 60,
    themes: ["confidence", "leadership", "career-pivots"],
    detailSummary: "Jennifer Prendki, PhD, sharpens the confidence cluster and adds a strong signal around executive presence, leadership, and continuing forward despite noise."
  },
  {
    id: "episode-6",
    type: "episode",
    guestId: "petra-soderling",
    guestName: "Petra Soderling",
    label: "Episode 6",
    subtitle: "Breaking the PhD stereotype around quantum work",
    themes: ["accessibility", "career-pivots", "applied-infrastructure"],
    detailSummary: "Petra is a major bridge node for accessibility, showing that quantum work does not require a single academic path and can benefit from business fluency."
  },
  {
    id: "episode-7",
    type: "episode",
    guestId: "sierra-clouse",
    guestName: "Sierra Ré Hyson",
    label: "Episode 7",
    subtitle: "Taking chances and building through trust",
    themes: ["confidence", "community", "career-pivots"],
    detailSummary: "Sierra extends the community and confidence clusters, emphasizing opportunity, trust, and the importance of people willing to take a chance on emerging talent."
  },
  {
    id: "episode-8",
    type: "episode",
    guestId: "marie-eve-boulonger",
    guestName: "Marie-Eve Boulanger, PhD",
    label: "Episode 8",
    subtitle: "Security-forward networking infrastructure",
    left: 40,
    top: 86,
    themes: ["security", "networking", "applied-infrastructure"],
    detailSummary: "Marie-Eve Boulanger, PhD, concentrates the technical side of the map around networking, infrastructure, and designing future systems with security in mind."
  },
  {
    id: "episode-9",
    type: "episode",
    guestId: "sahar-hejazi",
    guestName: "Sahar Hejazi, PhD",
    label: "Episode 9",
    subtitle: "Leadership, mentorship, and translating quantum beyond academia",
    left: 24,
    top: 74,
    themes: ["confidence", "leadership", "mentorship", "real-world-translation"],
    detailSummary: "Sahar Hejazi, PhD, adds a strong bridge between leadership, mentorship, and the practical work of translating quantum from research into real-world impact."
  },
  {
    id: "episode-10",
    type: "episode",
    guestId: "noelle-ibrahim",
    guestName: "Noelle Ibrahim, PhD",
    label: "Episode 10",
    subtitle: "Mapping quantum milestones to ROI and near-term value",
    left: 22,
    top: 56,
    themes: ["confidence", "leadership", "real-world-translation", "applied-infrastructure"],
    detailSummary: "Noelle Ibrahim, PhD, connects technical rigor with commercialization, emphasizing milestone-to-ROI mapping, practical utility, and near-term business value."
  },
  {
    id: "episode-11",
    type: "episode",
    guestId: "bruna-shinohara",
    guestName: "Bruna Shinohara, PhD",
    label: "Episode 11",
    subtitle: "Science communication, access, and asking for support",
    left: 30,
    top: 88,
    themes: ["accessibility", "confidence", "community", "real-world-translation", "career-pivots"],
    detailSummary: "Bruna Shinohara, PhD, extends the map toward global access and science communication, connecting Portuguese-language outreach, visible role models, and the confidence to ask for mentorship and opportunity."
  },
  {
    id: "episode-12",
    type: "episode",
    guestId: "harshitta-gandhi",
    guestName: "Harshitta Gandhi",
    label: "Episode 12",
    subtitle: "Quantum machine learning, imagination, and energy-efficient systems",
    left: 14,
    top: 40,
    themes: ["curiosity", "accessibility", "applied-infrastructure", "real-world-translation"],
    detailSummary: "Harshitta connects imagination and approachability with applied quantum machine learning, showing how quantum methods can support energy-efficient systems and other practical problems."
  },
  {
    id: "episode-13",
    type: "episode",
    guestId: "sahar-ben-rached",
    guestName: "Sahar Ben Rached",
    label: "Episode 13",
    subtitle: "Modular processors, distributed architectures, and collaboration",
    left: 18,
    top: 22,
    themes: ["networking", "applied-infrastructure", "community", "real-world-translation"],
    detailSummary: "Sahar connects modular quantum processors and distributed architectures with the collaboration required to scale systems, research communities, and access to the field."
  },
  {
    id: "episode-17",
    type: "episode",
    guestId: "olga-mamlyga",
    guestName: "Olga Mamlyga",
    label: "Episode 17",
    subtitle: "Turning quantum cybersecurity awareness into real-world action",
    left: 34,
    top: 12,
    themes: ["security", "applied-infrastructure", "real-world-translation", "leadership"],
    detailSummary: "Olga brings urgency to the security cluster, emphasizing that quantum resilience must move beyond awareness into implementation, partnerships, and secure real-world systems."
  },
  {
    id: "episode-14",
    type: "episode",
    guestId: "rachel-noek",
    guestName: "Rachel Noek",
    label: "Episode 14",
    subtitle: "Leading quantum teams through ambiguity and usable products",
    themes: ["leadership", "confidence", "applied-infrastructure", "real-world-translation"],
    detailSummary: "Rachel connects leadership and confidence to the product-facing work of turning ambiguous science into usable systems, decisions, and team momentum."
  },
  {
    id: "episode-15",
    type: "episode",
    guestId: "karuna-anna-sajeevan",
    guestName: "Karuna Anna Sajeevan",
    label: "Episode 15",
    subtitle: "New pathways, learning signals, and community entry points",
    themes: ["curiosity", "accessibility", "community", "career-pivots"],
    detailSummary: "Karuna extends the early-career and access side of the map, linking curiosity, community support, and the practical signals that help more people find a path into quantum."
  },
  {
    id: "episode-18",
    type: "episode",
    guestId: "louise-davey",
    guestName: "Louise Davey",
    label: "Episode 18",
    subtitle: "Quantum readiness as governance, risk, and board priority",
    themes: ["leadership", "security", "real-world-translation", "applied-infrastructure"],
    detailSummary: "Louise brings the map into governance and risk, showing that quantum readiness is not only technical work but an accountability and business-priority conversation."
  },
  {
    id: "episode-16",
    type: "episode",
    guestId: "alicia-welden",
    guestName: "Alicia Welden",
    label: "Episode 16",
    subtitle: "Quantum chemistry, partnerships, and applied progress",
    themes: ["real-world-translation", "applied-infrastructure", "career-pivots", "community"],
    detailSummary: "Alicia bridges research, partnerships, and implementation, emphasizing that excitement only becomes progress when it is translated through hard work and practical collaboration."
  },
  {
    id: "episode-19",
    type: "episode",
    guestId: "ria-chakraborty",
    guestName: "Ria Chakraborty",
    label: "Episode 19",
    subtitle: "Quantum as a socio-technical system",
    themes: ["leadership", "community", "security", "real-world-translation"],
    detailSummary: "Ria expands the web toward policy and societal impact, connecting quantum science to security, governance, community context, and the consequences of technical choices."
  },
  {
    id: "episode-20",
    type: "episode",
    guestId: "danica-marsden",
    guestName: "Danica Marsden",
    label: "Episode 20",
    subtitle: "From telescope building to quantum strategy",
    themes: ["career-pivots", "mentorship", "applied-infrastructure", "real-world-translation"],
    detailSummary: "Danica traces her move from hands-on astrophysics to quantum hardware and strategy. She shares what mentorship taught her about career pivots and explains why chemistry and materials simulation are promising applications for quantum computing."
  },
  {
    id: "episode-21",
    type: "episode",
    guestId: "marina-walt",
    guestName: "Dr. Marina Walt",
    label: "Episode 21",
    subtitle: "Practical use cases, benchmarking, and quantum advantage",
    themes: ["career-pivots", "applied-infrastructure", "real-world-translation", "leadership", "confidence"],
    detailSummary: "Marina describes moving from software development into physics, then explains how benchmarking quantum software can improve classical methods and help identify practical quantum use cases."
  },
  {
    id: "episode-22",
    type: "episode",
    guestId: "maria-gragera-garces",
    guestName: "María Gragera Garcés, PhD",
    label: "Episode 22",
    subtitle: "Distributed quantum computing and making research accessible",
    themes: ["networking", "accessibility", "mentorship", "career-pivots"],
    detailSummary: "María Gragera Garcés, PhD, explains how networked quantum computers can share a workload and why coordinating them is difficult. She also reflects on how mentors and industry experience shaped her career and why she makes a point of explaining her research in plain language."
  },
  {
    id: "episode-23",
    type: "episode",
    guestId: "mariia-mykhailova",
    guestName: "Mariia Mykhailova",
    label: "Episode 23",
    subtitle: "Building and teaching quantum software",
    themes: ["career-pivots", "curiosity", "accessibility", "applied-infrastructure"],
    detailSummary: "Mariia describes learning quantum computing on the job while helping build Q#. She uses Grover’s search to explain why quantum algorithms behave differently from classical ones and discusses how she teaches programming and error correction through hands-on exercises."
  },
  {
    id: "episode-24",
    type: "episode",
    guestId: "kobra-mahdavipour",
    guestName: "Kobra Mahdavipour, PhD",
    label: "Episode 24",
    subtitle: "Entanglement, quantum sensing, and finding confidence in research",
    themes: ["career-pivots", "confidence", "mentorship", "networking", "real-world-translation"],
    detailSummary: "Kobra Mahdavipour, PhD, traces her research path across Iran, Italy, and Canada and reflects on the mentors who helped her find her confidence. She explains how her work on entanglement led her to ask whether linking atomic clocks could improve measurements in a quantum sensor network."
  }
];

const themeNodes = [
  {
    id: "curiosity",
    type: "theme",
    family: "human",
    label: "Curiosity",
    subtitle: "The recurring permission to explore without having every answer first.",
    left: 32,
    top: 30
  },
  {
    id: "leadership",
    type: "theme",
    family: "human",
    label: "Leadership",
    subtitle: "Human-centered leadership, voice, and responsibility show up across multiple episodes.",
    left: 50,
    top: 30
  },
  {
    id: "security",
    type: "theme",
    family: "technical",
    label: "Security By Design",
    subtitle: "Build security into quantum infrastructure early instead of bolting it on later.",
    left: 68,
    top: 30
  },
  {
    id: "career-pivots",
    type: "theme",
    family: "career",
    label: "Career Pivots",
    subtitle: "Non-linear paths into quantum are normal, useful, and often an advantage.",
    left: 32,
    top: 44
  },
  {
    id: "accessibility",
    type: "theme",
    family: "career",
    label: "Accessibility",
    subtitle: "Quantum becomes stronger when the field is understandable beyond a narrow expert circle.",
    left: 32,
    top: 58
  },
  {
    id: "networking",
    type: "theme",
    family: "technical",
    label: "Quantum Networking",
    subtitle: "Infrastructure, communication, and entanglement-aware systems form a distinct technical thread.",
    left: 68,
    top: 44
  },
  {
    id: "confidence",
    type: "theme",
    family: "human",
    label: "Confidence",
    subtitle: "Several guests describe confidence as persistence, not certainty.",
    left: 50,
    top: 44
  },
  {
    id: "community",
    type: "theme",
    family: "human",
    label: "Community",
    subtitle: "Progress often depends on trust, advocates, and people willing to open doors.",
    left: 32,
    top: 72
  },
  {
    id: "mentorship",
    type: "theme",
    family: "human",
    label: "Mentorship",
    subtitle: "Supportive mentors and visible allies help people navigate the field without losing themselves.",
    left: 50,
    top: 72
  },
  {
    id: "applied-infrastructure",
    type: "theme",
    family: "technical",
    label: "Applied Infrastructure",
    subtitle: "The show repeatedly returns to systems, tools, and usable deployment rather than theory alone.",
    left: 68,
    top: 58
  },
  {
    id: "real-world-translation",
    type: "theme",
    family: "technical",
    label: "Real-World Translation",
    subtitle: "A recurring challenge is moving quantum ideas out of the lab and into language, products, and decisions people can use.",
    left: 68,
    top: 72
  }
];

function episodeNumber(node) {
  const match = node.label.match(/\d+/);
  return match ? Number(match[0]) : 999;
}

function positionEpisodeNodes(nodes, containerWidth = 0) {
  const orderedNodes = [...nodes].sort((a, b) => episodeNumber(a) - episodeNumber(b));
  const centerX = 50;
  const centerY = 50;
  const isCompact = containerWidth > 0 && containerWidth < 680;
  const radiusX = isCompact ? 31 : 40;
  const radiusY = isCompact ? 45 : 42;

  return orderedNodes.map((node, index) => {
    const angle = (-90 + (360 / orderedNodes.length) * index) * (Math.PI / 180);

    return {
      ...node,
      left: centerX + Math.cos(angle) * radiusX,
      top: centerY + Math.sin(angle) * radiusY
    };
  });
}

const transcriptEdges = transcriptNodes.flatMap((episodeNode) =>
  episodeNode.themes.map((themeId) => ({
    from: episodeNode.id,
    to: themeId
  }))
);

function releaseRank(guest) {
  if (Number.isFinite(guest.releaseOrder)) {
    return guest.releaseOrder;
  }

  return null;
}

function parseEpisodeOrder(episodeLabel = "") {
  const seasonMatch = episodeLabel.match(/season\s+(\d+)/i);
  const episodeMatch = episodeLabel.match(/episode\s+(\d+)/i);

  if (!seasonMatch || !episodeMatch) {
    return null;
  }

  return {
    season: Number(seasonMatch[1]),
    episode: Number(episodeMatch[1])
  };
}

function compareGuestsByEpisode(leftGuest, rightGuest) {
  const leftReleaseRank = releaseRank(leftGuest);
  const rightReleaseRank = releaseRank(rightGuest);

  if (leftReleaseRank !== null && rightReleaseRank !== null) {
    return leftReleaseRank - rightReleaseRank;
  }

  if (leftReleaseRank !== null) {
    return -1;
  }

  if (rightReleaseRank !== null) {
    return 1;
  }

  const leftEpisode = parseEpisodeOrder(leftGuest.episode);
  const rightEpisode = parseEpisodeOrder(rightGuest.episode);

  if (leftEpisode && rightEpisode) {
    if (leftEpisode.season !== rightEpisode.season) {
      return leftEpisode.season - rightEpisode.season;
    }

    if (leftEpisode.episode !== rightEpisode.episode) {
      return leftEpisode.episode - rightEpisode.episode;
    }
  } else if (leftEpisode) {
    return -1;
  } else if (rightEpisode) {
    return 1;
  }

  return leftGuest.name.localeCompare(rightGuest.name);
}

const sortedGuests = [...guests].sort(compareGuestsByEpisode);

function renderTranscriptOverview() {
  if (!themeOverview) {
    return;
  }

  const guestNames = new Map(guests.map((guest) => [guest.id, guest.name]));
  themeOverview.innerHTML = transcriptClusters
    .map(
      (cluster) => `
        <article class="theme-cluster-card">
          <div>
            <p class="section-kicker">${cluster.title}</p>
            <h3>${cluster.summary}</h3>
          </div>
          <div class="theme-chip-row">
            ${cluster.themes
              .map(
                (theme) =>
                  `<span class="theme-chip theme-chip--${cluster.themeFamily}">${theme}</span>`
              )
              .join("")}
          </div>
          <div class="theme-card-links">
            ${cluster.guestIds
              .map((guestId) => guestNames.get(guestId))
              .filter(Boolean)
              .map((name) => `<span class="theme-link-pill">${name}</span>`)
              .join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function renderTranscriptMap() {
  if (!themeMap || !themeDetailTitle || !themeDetailSummary || !themeDetailEpisodes || !themeDetailThemes) {
    return;
  }

  const positionedEpisodeNodes = positionEpisodeNodes(transcriptNodes, themeMap.clientWidth);
  const nodes = [...themeNodes, ...positionedEpisodeNodes];
  const nodeById = new Map(nodes.map((node) => [node.id, node]));

  themeMap.innerHTML = `
    <svg aria-hidden="true">
      ${transcriptEdges
        .map((edge, index) => {
          const fromNode = nodeById.get(edge.from);
          const toNode = nodeById.get(edge.to);
          const familyClass = toNode?.family ? `theme-map-line--${toNode.family}` : "";

          return `
            <line
              class="theme-map-line ${familyClass}"
              data-edge-index="${index}"
              data-from="${edge.from}"
              data-to="${edge.to}"
              ${toNode?.family ? `data-family="${toNode.family}"` : ""}
              x1="${fromNode.left}%"
              y1="${fromNode.top}%"
              x2="${toNode.left}%"
              y2="${toNode.top}%"
            ></line>
          `;
        })
        .join("")}
    </svg>
    ${nodes
      .map((node) => {
        const isTheme = node.type === "theme";
        const nodeClass = isTheme ? "theme-node" : "episode-node";
        const eyebrow = isTheme ? node.family : node.label;
        const title = isTheme ? node.label : node.guestName;
        const meta = isTheme ? node.subtitle : node.subtitle;
        const episodeLabel = isTheme ? "" : `E${episodeNumber(node)}`;
        const guest = isTheme ? null : guests.find((guestRecord) => guestRecord.id === node.guestId);
        const guestImage = guest?.imageSrc || "";

        return `
          <button
            class="theme-map-node ${nodeClass}"
            type="button"
            data-node-id="${node.id}"
            ${isTheme ? `data-family="${node.family}"` : ""}
            style="left:${node.left}%; top:${node.top}%"
            aria-label="Open ${title}"
          >
            ${
              isTheme
                ? `
                  <span class="theme-node__marker" aria-hidden="true"></span>
                  <span class="theme-map-node__eyebrow">${eyebrow}</span>
                  <h4 class="theme-map-node__title">${title}</h4>
                  <p class="theme-map-node__meta">${meta}</p>
                `
                : `
                  <span class="episode-node__photo">
                    ${
                      guestImage
                        ? `<img src="${guestImage}" alt="" loading="lazy">`
                        : `<span>${title.split(" ").map((part) => part[0]).join("").slice(0, 2)}</span>`
                    }
                  </span>
                  <span class="episode-node__number">${episodeLabel}</span>
                  <span class="episode-node__name">${title}</span>
                `
            }
          </button>
        `;
      })
      .join("")}
  `;

  const nodeButtons = [...themeMap.querySelectorAll(".theme-map-node")];
  const lineEls = [...themeMap.querySelectorAll(".theme-map-line")];
  const initialTitle = themeDetailTitle.textContent;
  const initialSummary = themeDetailSummary.textContent;

  themeMapReset?.addEventListener("click", () => {
    nodeButtons.forEach((button) => button.classList.remove("is-active", "is-connected", "is-dimmed"));
    lineEls.forEach((line) => line.classList.remove("is-active", "is-dimmed"));
    themeDetailTitle.textContent = initialTitle;
    themeDetailSummary.textContent = initialSummary;
    themeDetailEpisodes.replaceChildren();
    themeDetailThemes.replaceChildren();
  });

  function setListItems(target, items) {
    target.innerHTML = items.map((item) => `<li>${item}</li>`).join("");
  }

  function episodeTitle(node) {
    const label = `${node.label}: ${node.guestName}`;
    const youtubeUrl = guests.find((guest) => guest.id === node.guestId)?.youtubeEpisodeUrl;
    if (!youtubeUrl) {
      return label;
    }

    const link = document.createElement("a");
    link.href = youtubeUrl;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = label;
    return link;
  }

  function setConnectedEpisodes(episodes) {
    themeDetailEpisodes.replaceChildren(...episodes.map(({ node, sharedThemes }) => {
      const item = document.createElement("li");
      item.append(episodeTitle(node));
      if (sharedThemes) {
        item.append(` (${sharedThemes})`);
      }
      return item;
    }));
  }

  function highlightNode(nodeId) {
    const selectedNode = nodeById.get(nodeId);

    if (!selectedNode) {
      return;
    }

    const connectedNodeIds = new Set(
      transcriptEdges
        .filter((edge) => edge.from === nodeId || edge.to === nodeId)
        .flatMap((edge) => [edge.from, edge.to])
    );
    connectedNodeIds.add(nodeId);

    nodeButtons.forEach((button) => {
      const isConnected = connectedNodeIds.has(button.dataset.nodeId);
      button.classList.toggle("is-active", button.dataset.nodeId === nodeId);
      button.classList.toggle("is-connected", isConnected && button.dataset.nodeId !== nodeId);
      button.classList.toggle("is-dimmed", !isConnected);
    });

    lineEls.forEach((line) => {
      const isActive = line.dataset.from === nodeId || line.dataset.to === nodeId;
      line.classList.toggle("is-active", isActive);
      line.classList.toggle("is-dimmed", !isActive);
    });

    if (selectedNode.type === "theme") {
      const relatedEpisodes = positionedEpisodeNodes.filter((episodeNode) =>
        episodeNode.themes.includes(selectedNode.id)
      );
      const siblingThemes = [...new Set(
        relatedEpisodes.flatMap((episodeNode) => episodeNode.themes).filter((themeId) => themeId !== selectedNode.id)
      )]
        .map((themeId) => themeNodes.find((themeNode) => themeNode.id === themeId)?.label)
        .filter(Boolean);

      themeDetailTitle.textContent = selectedNode.label;
      themeDetailSummary.textContent = selectedNode.subtitle;
      setConnectedEpisodes(relatedEpisodes.map((node) => ({ node })));
      setListItems(themeDetailThemes, siblingThemes);
      return;
    }

    const relatedThemes = selectedNode.themes
      .map((themeId) => themeNodes.find((themeNode) => themeNode.id === themeId)?.label)
      .filter(Boolean);
    const relatedEpisodes = positionedEpisodeNodes
      .filter(
        (episodeNode) =>
          episodeNode.id !== selectedNode.id &&
          episodeNode.themes.some((themeId) => selectedNode.themes.includes(themeId))
      )
      .map((episodeNode) => {
        const sharedThemeLabels = episodeNode.themes
          .filter((themeId) => selectedNode.themes.includes(themeId))
          .map((themeId) => themeNodes.find((themeNode) => themeNode.id === themeId)?.label)
          .filter(Boolean)
          .join(", ");

        return { node: episodeNode, sharedThemes: sharedThemeLabels };
      });

    themeDetailTitle.replaceChildren(episodeTitle(selectedNode));
    themeDetailSummary.textContent = selectedNode.detailSummary;
    setConnectedEpisodes(relatedEpisodes);
    setListItems(themeDetailThemes, relatedThemes);

    const selectedGuest = guests.find((guest) => guest.id === selectedNode.guestId);

    if (selectedGuest) {
      renderDetail(selectedGuest);
    }
  }

  nodeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      highlightNode(button.dataset.nodeId);
    });
  });

}

function detailRole(guest) {
  const genericRoles = ["Guest from the show", "Guest from Impact Quantum"];
  return genericRoles.includes(guest.role) ? "" : guest.role || "";
}

function initialsFor(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function createPortraitMarkup(guest) {
  if (guest.imageSrc) {
    return `<img src="${guest.imageSrc}" alt="${guest.imageAlt || guest.name}">`;
  }

  return `<div class="avatar-fallback" aria-hidden="true">${initialsFor(guest.name)}</div>`;
}

function renderInfographic(guest) {
  if (guest.infographicSrc) {
    return `
      <a href="${guest.infographicSrc}" target="_blank" rel="noreferrer" aria-label="Open full-size infographic for ${guest.name}">
        <img src="${guest.infographicSrc}" alt="${guest.infographicAlt || `Infographic for ${guest.name}`}">
      </a>
    `;
  }

  if (guest.infographicUrl) {
    return `
      <a href="${guest.infographicUrl}" target="_blank" rel="noreferrer" aria-label="Open full-size infographic for ${guest.name}">
        <img src="${guest.infographicUrl}" alt="${guest.infographicAlt || `Infographic for ${guest.name}`}">
      </a>
    `;
  }

  return `
    <div class="info-fallback">
      <p>Infographic unavailable.</p>
    </div>
  `;
}

function renderDetail(guest) {
  activeGuestId = guest.id;
  const isUnreleased = Boolean(guest.releaseStatus && !guest.youtubeEpisodeUrl);
  const hasQuote = Boolean(guest.quote && !guest.quote.startsWith("Add a pull quote"));
  const hasInfographic = Boolean(guest.infographicSrc || guest.infographicUrl);
  const showInfographic = !isUnreleased || hasInfographic;

  detailEmpty.classList.add("is-hidden");
  featureCard.classList.remove("is-hidden");

  featureRole.textContent = detailRole(guest);
  featureName.textContent = guest.name;
  featureCompany.textContent = guest.company || "";
  featureQuote.textContent = hasQuote ? `"${guest.quote}"` : "";
  featureQuote.classList.toggle("is-hidden", !hasQuote);
  featureReleaseNote.textContent = guest.releaseStatus || "";
  featureReleaseNote.classList.toggle("is-hidden", !isUnreleased);
  featureLinkedin.href = guest.linkedinUrl || "#";
  featureLinkedin.classList.toggle("is-hidden", !guest.linkedinUrl);
  featureTranscript.href = guest.transcriptUrl || "#";
  featureTranscript.classList.toggle("is-hidden", !guest.transcriptUrl);
  featureEpisodeLink.href = guest.youtubeEpisodeUrl || "#";
  featureEpisodeLink.classList.toggle("is-hidden", !guest.youtubeEpisodeUrl);
  featureInfoLabel.textContent = guest.infographicLabel || "";
  featureEpisode.textContent = guest.episode || "";
  const episodeUrl = guest.youtubeEpisodeUrl || guest.transcriptUrl;
  if (episodeUrl) {
    featureEpisode.href = episodeUrl;
  } else {
    featureEpisode.removeAttribute("href");
  }
  featureFocus.textContent = guest.focus || "";
  featureMediaGrid.classList.toggle("is-hidden", !showInfographic);
  featureInfoSlot.innerHTML = showInfographic ? renderInfographic(guest) : "";

  document.querySelectorAll(".portrait-button").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.guestId === guest.id);
  });
}

function renderPortraits() {
  if (!guests.length) {
    Object.values(portraitGrids).forEach((grid) => {
      if (grid) {
        grid.innerHTML = "<p>No guests have been added yet.</p>";
      }
    });

    return;
  }

  GROUPS.forEach((group) => {
    const grid = portraitGrids[group.id];

    if (!grid) {
      return;
    }

    const groupedGuests = sortedGuests.filter((guest) => guest.group === group.id);

    if (!groupedGuests.length) {
      grid.innerHTML = "<p>No guests in this section yet.</p>";
      return;
    }

    grid.innerHTML = groupedGuests
      .map(
        (guest) => `
          <button class="portrait-button" type="button" data-guest-id="${guest.id}" aria-label="Open ${guest.name}">
            <div class="portrait-media">
              ${createPortraitMarkup(guest)}
            </div>
            <div class="portrait-copy">
              <h3>${guest.name}</h3>
            </div>
          </button>
        `
      )
      .join("");
  });

  document.querySelectorAll(".portrait-button").forEach((button) => {
    button.addEventListener("click", () => {
      const guest = sortedGuests.find((entry) => entry.id === button.dataset.guestId);

      if (guest) {
        renderDetail(guest);
      }
    });
  });
}

renderPortraits();
renderTranscriptOverview();
renderTranscriptMap();

const defaultGuest = sortedGuests.find((guest) => guest.group === "women-in-quantum");

if (defaultGuest && !activeGuestId) {
  renderDetail(defaultGuest);
}
