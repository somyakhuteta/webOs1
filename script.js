let biggestIndex = 1;

function updateTime() {
    document.querySelector("#timeElement").innerHTML = new Date().toLocaleString();
}

updateTime();
setInterval(updateTime, 1000);

const caseInfo = {
    title: "The Midnight Ledger",
    summary: "A ledger containing donor records vanished from the Blackstone Museum during a storm, and the room was left in perfect disorder. The break-in was quiet, but the evidence points toward someone with both access and motive, and a second set of footsteps that never reached the exit.",
    lead: "The last known copy of the ledger was kept in the east vault under lock and key, with a spare key hidden behind the curator's desk lamp and a private access note tucked inside a donor folder.",
    clue: "A silver cufflink, a damp footprint, a torn sleeve thread, and a burnt candle stub were discovered beside the shattered window, each hinting that the thief was not alone and that the escape had been rehearsed."
};

const suspects = [
    {
        name: "Mira Quinn",
        role: "Assistant Curator",
        motive: "She stood to lose her position if the donor list was exposed, and she had already begun locking away the museum's most sensitive files.",
        alibi: "She said she was cataloging archives in the lower records room, but the room's logbook was altered after midnight.",
        culprit: false,
        hints: [
            "Mira's concern was not money, but the archive files that could destroy her career.",
            "She knew where the spare key was hidden and moved through the lower records room with purpose.",
            "Her altered logbook suggests she wanted the trail to look messy but not impossible.",
            "The donor folder note fits her: she wanted the museum's secret list buried before anyone asked questions."
        ],
        stories: [
            "Mira first appears as a careful keeper of records, but the missing ledger begins to look like a personal purge.",
            "Her story grows darker when the hidden spare key and the altered logbook point to someone who understood the museum's private routes.",
            "The case shifts as her fear of exposure becomes a motive stronger than simple greed.",
            "By the end, she becomes the suspect who would rather bury the truth than let it reach the donors."
        ]
    },
    {
        name: "Elias Stone",
        role: "Security Guard",
        motive: "He had access to the museum after hours and a debt to settle, which made the missing ledger far more valuable to him than the museum itself.",
        alibi: "He claimed he was checking the west corridor cameras, but a fresh rain mark was found on his boots.",
        culprit: false,
        hints: [
            "Elias had the route, the timing, and the patience to wait in the storm without being seen.",
            "The damp footprint and the rain on his boots make his alibi look thinner with every step.",
            "He knew the camera blind spots and could have slipped through the west wing unseen.",
            "The candle stub suggests he waited in the shadows before moving the ledger."
        ],
        stories: [
            "Elias enters the case as the guard who should have seen everything, but the storm makes his story less certain.",
            "His role changes when the wet prints and the candle stub suggest he was already inside the museum before the alarm was fully checked.",
            "The investigation starts to lean toward someone who understood the building's blind spots and could exploit them.",
            "He becomes the quiet threat in the building: the one person who could move unseen and still leave a trail behind."
        ]
    },
    {
        name: "June Mercer",
        role: "Visitor Relations Lead",
        motive: "She knew the donor names and wanted the museum under new leadership, which would make the ledger a weapon as much as a record.",
        alibi: "She said she was preparing the evening briefing at reception, yet her phone records show a call made to the east wing just before the alarm.",
        culprit: true,
        hints: [
            "June's public role hides a private motive: she wanted the donor scandal buried before it spread.",
            "The cufflink was left behind to misdirect the team and make the theft look careless.",
            "Her call to the east wing lines up with the moment the museum's internal route was used.",
            "The ledger mattered because it held the names and secrets she needed to control."
        ],
        stories: [
            "June first looks like a polished host, but the donor folder note turns her into a far more dangerous player.",
            "Her story sharpens when the evidence points not to a random burglary, but to someone who knew exactly how the archive worked.",
            "The investigation reveals she had both the access and the motive to use the museum's own secrets as leverage.",
            "In the final turn, June becomes the person who used the storm to hide a deliberate, calculated theft."
        ]
    }
];

const evidence = [
    {
        item: "Silver Cufflink",
        detail: "Found beside the shattered east window and engraved with a single letter, as if the thief dropped it in a moment of panic.",
        status: "<ins>Matched to a known suspect</ins>",
        linkedSuspect: null
    },
    {
        item: "Damp Footprint",
        detail: "A muddy print was left near the vault door, suggesting a hurried exit and a second figure moving through the rain.",
        status: "<del>Too faint for a full match</del>",
        linkedSuspect: null
    },
    {
        item: "Service Keycard",
        detail: "The keycard was logged after midnight in the lower records wing, and the access time matches the moments just before the ledger vanished.",
        status: "<ins>Access record confirmed</ins>",
        linkedSuspect: null
    },
    {
        item: "Burnt Candle Stub",
        detail: "A candle stub was discovered in the empty display alcove, showing that the intruder had waited in the dark before moving the ledger.",
        status: "<ins>Placed after the final staff briefing</ins>",
        linkedSuspect: null
    },
    {
        item: "Donor Folder Note",
        detail: "A folded note inside the donor folder referenced a secret list and a private meeting that never made it to the official records.",
        status: "<ins>Connected to the missing ledger</ins>",
        linkedSuspect: null
    }
];

const timeline = [
    { time: "21:40", event: "The museum lights dimmed and the east wing alarm briefly flickered while rain beat against the glass.", linkedSuspect: null },
    { time: "22:05", event: "A staff member reported a shadow near the vault entrance and a figure slipping behind the display cases.", linkedSuspect: null },
    { time: "22:12", event: "The ledger was confirmed missing from the secured cabinet, leaving only a broken latch and wet footprints behind.", linkedSuspect: null },
    { time: "22:20", event: "A candle stub was found tucked beside the east display alcove, proving that someone had waited in the dark before moving the records.", linkedSuspect: null },
    { time: "22:30", event: "The service keycard was logged in the lower records wing, just moments before the final lights went dark.", linkedSuspect: null },
    { time: "22:45", event: "A donor folder note appeared to be missing from the curator's desk, suggesting that the theft was tied to the museum's hidden history.", linkedSuspect: null }
];

let selectedSuspect = "";
let hintIndex = 0;
let storyIndex = 0;
let currentEvidenceIndex = 0;
let currentTimelineIndex = 0;

const truthStory = "The museum theft was not just a burglary. June Mercer used the storm and the museum's own private access route to remove the ledger after the alarm had already been misdirected. She left the cufflink behind to make the crime look like a careless break-in, but the altered logbook, the hidden spare key, the candle stub, and the donor note all point to someone who knew the museum's secrets better than anyone else. The reason the case changed direction was that the ledger was never only about money. It was about the donor scandal, the hidden records, and the power to control what the museum would reveal next.";

function updateFocusPanel(name) {
    const focusStatus = document.querySelector("#focusStatus");
    if (name) {
        const suspect = suspects.find(function (item) {
            return item.name === name;
        });
        focusStatus.innerHTML = `You are currently focusing on <strong>${suspect.name}</strong>. ${suspect.role}`;
    } else {
        focusStatus.innerHTML = "No suspect selected yet.";
    }
}

function updateHintControls() {
    const hintButton = document.querySelector("#hintButton");
    const storyButton = document.querySelector("#storyButton");

    if (selectedSuspect) {
        hintButton.disabled = false;
        storyButton.disabled = false;
    } else {
        hintButton.disabled = true;
        storyButton.disabled = true;
    }
}

function updateHintDisplay() {
    const hintText = document.querySelector("#hintText");
    if (!selectedSuspect) {
        hintText.innerText = "Select a suspect first to begin the investigation.";
        return;
    }

    const suspect = suspects.find(function (item) {
        return item.name === selectedSuspect;
    });
    const currentHints = suspect && suspect.hints ? suspect.hints : [];
    hintText.innerText = `Hint ${hintIndex + 1}/${currentHints.length}: ${selectedSuspect}: ${currentHints[hintIndex] || "No further hint available."}`;
}

function updateStoryDisplay() {
    const storyText = document.querySelector("#storyText");
    if (!selectedSuspect) {
        storyText.innerText = "Select a suspect first and then reveal the next lead.";
        return;
    }

    const suspect = suspects.find(function (item) {
        return item.name === selectedSuspect;
    });
    const currentStories = suspect && suspect.stories ? suspect.stories : [];
    storyText.innerText = `Story ${storyIndex + 1}/${currentStories.length}: ${selectedSuspect} is now at the center of the story: ${currentStories[storyIndex] || "No further story available."}`;
}

function selectSuspect(name) {
    if (!name) {
        return;
    }

    selectedSuspect = name;
    hintIndex = 0;
    storyIndex = 0;
    updateFocusPanel(selectedSuspect);
    updateHintControls();
    updateHintDisplay();
    updateStoryDisplay();
    const theoryMessage = document.querySelector("#theoryMessage");
    if (theoryMessage) {
        theoryMessage.innerHTML = `You are tracking <strong>${selectedSuspect}</strong>. Review the alibi and the evidence before deciding.`;
    }
}

function showNextHint() {
    if (!selectedSuspect) {
        return;
    }

    const suspect = suspects.find(function (item) {
        return item.name === selectedSuspect;
    });
    const currentHints = suspect && suspect.hints ? suspect.hints : [];

    if (!currentHints.length) {
        updateHintDisplay();
        return;
    }

    hintIndex++;
    if (hintIndex >= currentHints.length) {
        hintIndex = 0;
    }

    updateHintDisplay();
}

function showNextStory() {
    if (!selectedSuspect) {
        return;
    }

    const suspect = suspects.find(function (item) {
        return item.name === selectedSuspect;
    });
    const currentStories = suspect && suspect.stories ? suspect.stories : [];

    if (!currentStories.length) {
        updateStoryDisplay();
        return;
    }

    storyIndex++;
    if (storyIndex >= currentStories.length) {
        storyIndex = 0;
    }

    updateStoryDisplay();
}

function openWindow(element) {
    element.style.display = "block";
    biggestIndex++;
    element.style.zIndex = biggestIndex;
}

function closeWindow(element) {
    element.style.display = "none";
}

function renderCaseScreen() {
    document.querySelector("#caseTitle").innerText = caseInfo.title;
    document.querySelector("#caseSummary").innerText = caseInfo.summary;
    document.querySelector("#caseLead").innerText = caseInfo.lead;
    document.querySelector("#caseClue").innerText = caseInfo.clue;

    const suspectButtons = document.querySelector("#suspectButtons");
    suspectButtons.innerHTML = suspects.map(function (suspect) {
        return `<button class="suspect-button" data-name="${suspect.name}">${suspect.name}</button>`;
    }).join("");

    suspectButtons.querySelectorAll("button").forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedName = button.getAttribute("data-name");
            suspectButtons.querySelectorAll("button").forEach(function (item) {
                item.classList.remove("active");
            });
            button.classList.add("active");
            selectSuspect(selectedName);
        });
    });
}

function attachSuspectSelection() {
    document.addEventListener("click", function (event) {
        const button = event.target.closest(".suspect-button, .suspect-focus");
        if (!button) {
            return;
        }

        const selectedName = button.getAttribute("data-name");
        document.querySelectorAll(".suspect-button, .suspect-focus").forEach(function (item) {
            item.classList.remove("active");
        });
        button.classList.add("active");
        selectSuspect(selectedName);
    });
}

function renderSuspects() {
    const suspectList = document.querySelector("#suspectList");
    suspectList.innerHTML = suspects.map(function (suspect) {
        return `
            <div class="card">
                <h3>${suspect.name}</h3>
                <p><strong>Role:</strong> ${suspect.role}</p>
                <p><strong>Motive:</strong> ${suspect.motive}</p>
                <p><strong>Alibi:</strong> ${suspect.alibi}</p>
                <button class="suspect-focus" data-name="${suspect.name}">Focus on this suspect</button>
            </div>
        `;
    }).join("");

    suspectList.querySelectorAll(".suspect-focus").forEach(function (button) {
        button.addEventListener("click", function () {
            const selectedName = button.getAttribute("data-name");
            suspectList.querySelectorAll(".suspect-focus").forEach(function (item) {
                item.classList.remove("active");
            });
            button.classList.add("active");
            selectSuspect(selectedName);
        });
    });
}

function assignItemToSuspect(type, index, name) {
    if (type === "evidence") {
        evidence[index].linkedSuspect = name;
        renderEvidence();
    } else if (type === "timeline") {
        timeline[index].linkedSuspect = name;
        renderTimeline();
    }
}

function renderEvidence() {
    const evidenceList = document.querySelector("#evidenceList");
    const item = evidence[currentEvidenceIndex];

    if (!item) {
        evidenceList.innerHTML = "";
        return;
    }

    evidenceList.innerHTML = `
        <div class="card">
            <div class="window-nav">
                <button class="nav-button" data-target="evidence" data-direction="prev">← Previous</button>
                <span class="counter-badge">${currentEvidenceIndex + 1}/${evidence.length}</span>
                <button class="nav-button" data-target="evidence" data-direction="next">Next →</button>
            </div>
            <h3>${item.item}</h3>
            <p>${item.detail}</p>
            <p>${item.status}</p>
            <div class="assign-row">
                <p><strong>Link this clue to a person at the scene:</strong></p>
                <div class="assign-buttons">
                    ${suspects.map(function (suspect) {
                        const active = item.linkedSuspect === suspect.name ? "active" : "";
                        return `<button class="assign-button ${active}" data-item="evidence" data-index="${currentEvidenceIndex}" data-name="${suspect.name}">${suspect.name}</button>`;
                    }).join("")}
                </div>
            </div>
            <p class="assigned-note">Linked to: ${item.linkedSuspect || "No suspect assigned yet"}</p>
        </div>
    `;

    evidenceList.querySelectorAll(".assign-button").forEach(function (button) {
        button.addEventListener("click", function () {
            assignItemToSuspect(button.getAttribute("data-item"), Number(button.getAttribute("data-index")), button.getAttribute("data-name"));
        });
    });

    evidenceList.querySelectorAll(".nav-button").forEach(function (button) {
        button.addEventListener("click", function () {
            const direction = button.getAttribute("data-direction");
            currentEvidenceIndex = direction === "next"
                ? (currentEvidenceIndex + 1) % evidence.length
                : (currentEvidenceIndex - 1 + evidence.length) % evidence.length;
            renderEvidence();
        });
    });
}

function renderTimeline() {
    const timelineList = document.querySelector("#timelineList");
    const entry = timeline[currentTimelineIndex];

    if (!entry) {
        timelineList.innerHTML = "";
        return;
    }

    timelineList.innerHTML = `
        <div class="card">
            <div class="window-nav">
                <button class="nav-button" data-target="timeline" data-direction="prev">← Previous</button>
                <span class="counter-badge">${currentTimelineIndex + 1}/${timeline.length}</span>
                <button class="nav-button" data-target="timeline" data-direction="next">Next →</button>
            </div>
            <div class="timeline-item">
                <span class="timeline-time">${entry.time}</span>
                <span>${entry.event}</span>
            </div>
            <div class="assign-row">
                <p><strong>Link this moment to the person in the scene:</strong></p>
                <div class="assign-buttons">
                    ${suspects.map(function (suspect) {
                        const active = entry.linkedSuspect === suspect.name ? "active" : "";
                        return `<button class="assign-button ${active}" data-item="timeline" data-index="${currentTimelineIndex}" data-name="${suspect.name}">${suspect.name}</button>`;
                    }).join("")}
                </div>
            </div>
            <p class="assigned-note">Linked to: ${entry.linkedSuspect || "No suspect assigned yet"}</p>
        </div>
    `;

    timelineList.querySelectorAll(".assign-button").forEach(function (button) {
        button.addEventListener("click", function () {
            assignItemToSuspect(button.getAttribute("data-item"), Number(button.getAttribute("data-index")), button.getAttribute("data-name"));
        });
    });

    timelineList.querySelectorAll(".nav-button").forEach(function (button) {
        button.addEventListener("click", function () {
            const direction = button.getAttribute("data-direction");
            currentTimelineIndex = direction === "next"
                ? (currentTimelineIndex + 1) % timeline.length
                : (currentTimelineIndex - 1 + timeline.length) % timeline.length;
            renderTimeline();
        });
    });
}

function renderAll() {
    renderCaseScreen();
    renderSuspects();
    renderEvidence();
    renderTimeline();
}

renderAll();
attachSuspectSelection();
selectedSuspect = "";
updateFocusPanel(selectedSuspect);
updateHintControls();
updateHintDisplay();
updateStoryDisplay();

document.querySelector("#truthButton").addEventListener("click", function () {
    document.querySelector("#truthPanel").style.display = "block";
});

document.querySelector("#truthClose").addEventListener("click", function () {
    document.querySelector("#truthPanel").style.display = "none";
    document.querySelector("#truthHint").style.display = "none";
    document.querySelector("#truthPrompt").innerText = "Search the clues on the page to uncover the hidden truth.";
    document.querySelector("#truthStory").innerText = "";
});

document.querySelector("#truthConfirm").addEventListener("click", function () {
    document.querySelector("#truthPrompt").innerText = "The truth has been revealed.";
    document.querySelector("#truthStory").innerText = truthStory;
    document.querySelector("#truthHint").style.display = "block";
});

document.querySelector("#hintButton").addEventListener("click", function () {
    if (!selectedSuspect) {
        document.querySelector("#hintText").innerText = "Select a suspect first to begin the investigation.";
        return;
    }
    showNextHint();
});

document.querySelector("#storyButton").addEventListener("click", function () {
    if (!selectedSuspect) {
        document.querySelector("#storyText").innerText = "Select a suspect first and then reveal the next lead.";
        return;
    }
    showNextStory();
});

document.querySelector("#solveButton").addEventListener("click", function () {
    const culprit = suspects.find(function (suspect) {
        return suspect.culprit;
    });

    if (selectedSuspect === culprit.name) {
        document.querySelector("#theoryMessage").innerHTML = `<strong>Correct.</strong> ${culprit.name} was the one who used the service keycard and moved the ledger before midnight, then planted the cufflink to make the theft look like a simple break-in. The donor note and the altered logbook prove the motive was control over the museum's hidden history.`;
    } else {
        document.querySelector("#theoryMessage").innerHTML = "The trail is not complete yet. The first clue points one way, but the real story hides behind the records, the timing, and the hidden motive behind the theft.";
    }
});

document.querySelectorAll(".desktopIcon").forEach(function (icon) {
    icon.addEventListener("click", function () {
        const windowId = icon.getAttribute("data-window");
        openWindow(document.querySelector("#" + windowId));
    });
});

document.querySelectorAll(".closebutton").forEach(function (button) {
    button.addEventListener("click", function () {
        closeWindow(document.querySelector("#" + button.getAttribute("data-close")));
    });
});

function dragElement(element) {
    const header = element.querySelector(".windowheader");

    if (!header) {
        return;
    }

    let pos1 = 0;
    let pos2 = 0;
    let pos3 = 0;
    let pos4 = 0;

    header.onmousedown = dragMouseDown;

    function dragMouseDown(event) {
        event.preventDefault();
        pos3 = event.clientX;
        pos4 = event.clientY;
        document.onmouseup = closeDragElement;
        document.onmousemove = elementDrag;
    }

    function elementDrag(event) {
        event.preventDefault();
        pos1 = pos3 - event.clientX;
        pos2 = pos4 - event.clientY;
        pos3 = event.clientX;
        pos4 = event.clientY;
        element.style.top = (element.offsetTop - pos2) + "px";
        element.style.left = (element.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        document.onmouseup = null;
        document.onmousemove = null;
    }
}

document.querySelectorAll(".window").forEach(function (windowElement) {
    dragElement(windowElement);
    windowElement.addEventListener("mousedown", function () {
        biggestIndex++;
        windowElement.style.zIndex = biggestIndex;
    });
});

openWindow(document.querySelector("#caseWindow"));

