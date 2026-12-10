/**
 * Portfolio artifacts data and card renderer.
 *
 * Each artifact supports:
 * - id {string}: Unique identifier slug
 * - title {string}: Project display title
 * - description {string}: Project summary text
 * - skills {string[]}: Technologies and skills displayed as badges
 * - links {{ label: string, url: string }[]}: External action buttons
 * - role {string} [optional]: Your specific role on the project
 * - timeframe {string} [optional]: Year, semester, or course context
 * - image {string} [optional]: Path or URL to a preview image/GIF
 * - imageAlt {string} [optional]: Alt text for the preview image
 */
const ARTIFACTS = [
    {
        id: "monopolar",
        title: "MonopolAR",
        description:
            "MonopolAR is a game that I developed with a team of 4 for my GIMM 110 class at Boise State University. MonopolAR is essentially a game of Monopoly, but with a twist. The game is played through your phone camera, using the Unity AR Foundations package. With this, you can use your own Monopoly board and play a virtual version with no setup required. The image target creates an anchor point that the virtual play area will be set on top of and then the game is played similar to normal Monopoly. I have created a desktop version as well, which can be viewed on GitHub.",
        skills: ["C#", "Unity", "basic 3D Modeling"],
        links: [
            { label: "GitHub", url: "https://github.com/GavinTafoya/MonopolAr" }
        ]
    },
    {
        id: "burglar-trap",
        title: "Burglar Trap",
        description:
            "Burglar Trap is a 2D game I made for my first GIMM project. In the game, you control the security system of a store, as burglars try to break in. Being set up as a tower defense, the player will control guns, grenades, and time in order to stop the hordes of enemies who follow the set path. Having some experience with Unity and C# from previous projects, I was challenged to take the development a step further. To do this, I implemented the library for a LeapMotion hand tracker, which will track the movements of your hands and create a skeletal map over what is tracked. This gives the player the ability to control aspects of the game with their gestures.",
        skills: ["C#", "LeapMotion", "Unity", "Illustrator"],
        links: [
            { label: "Watch Trailer", url: "https://youtu.be/q-WdyoDUy6g" }
        ]
    },
    {
        id: "buccaneers-from-beyond",
        title: "Buccaneers from Beyond",
        description:
            "Buccaneers from Beyond is a fixed action 2D shooter, similar to Galaga. The player controls a pirate ship, the Friggerock, and must destroy the enemy ships, which are manned by Vikings. The idea may not seem very unique at first, but the gameplay gets very interesting. You are fighting in space, aboard a space \"pirate ship\" that must be upgraded through the resources collected by destroying the enemy ships. Upgrades include fuel capacity, ship integrity, cannon power, and thruster force. After surviving, you encounter Nordic beasts like the Kraken and Fenrir.",
        skills: ["Unity", "Aseprite", "C#"],
        links: [
            { label: "Watch Trailer", url: "https://youtu.be/OA6Vho_eyJU" },
            { label: "Dev Intro", url: "https://youtu.be/piBO6FwbiLA" },
            { label: "GameJolt", url: "https://gamejolt.com/games/bucc_from_beyond/761181" },
            {label: "GitHub", url: "https://github.com/GavinTafoya/BuccaneersFromBeyond" }
        ]
    },
    {
        id: "gimm-smart-chair",
        title: "GIMM Smart Chair",
        description:
            "The smart chair project was one of the tasks assigned to my co-intern and me from our internship with the GimmWorks Development Team. We built a chair using two pressure sensors and an Arduino with WiFi. When a person sits, timestamps are recorded and sent to a website (originally hosted on Heroku) that displays session time. I also 3D modeled a protective box for the Arduino.",
        skills: ["Arduino", "TinkerCad", "Resource Planning", "Premiere Pro"],
        links: [
            { label: "Watch Demo", url: "https://youtu.be/WI5lsaCfLpA" }
        ]
    },
    {
        id: "parallel",
        title: "Parallel",
        description:
            "Parallel is an interactive comic experience I created on a team of 4 in my second semester of the GIMM program. The game explains quantum entanglement through the use of mirror controls. The player controls characters A and B, who must solve puzzles to escape a ship overrun by alien ghosts. The project was completed in Unity and is hosted on GitHub.",
        skills: ["Unity", "GitHub", "Illustrator", "Team Brainstorming"],
        links: [
            { label: "Dev Log", url: "https://youtu.be/ZaSz6TII1vQ" },
            { label: "GitHub", url: "https://github.com/GavinTafoya/Parallel" }
        ]
    },
    {
        id: "fracture-in-time",
        title: "Fracture in Time",
        description:
            "Fracture in Time is a 3D action shooter with an emphasis on movement mechanics that I created individually in Unity from the end of my Sophomore year through Junior year at Boise State. The player is tasked with collecting an item called the Time Fractor, a device which has the ability to reverse time. Through a series of levels inside the Timeless Lumbermill, the player must navigate challenging platforming sections and combat encounters to stop whoever has been using the time fractor for their own nefarious purposes.",
        skills: ["Unity", "Maya", "VCV Rack", "Level Design", "UX Testing"],
        links: [
            { label: "Watch Demo", url: "https://youtu.be/D-Bx6hP2XgI" }
        ]
    }
];

function createElement(tag, className, textContent) {
    const el = document.createElement(tag);
    if (className) {
        el.className = className;
    }
    if (textContent !== undefined) {
        el.textContent = textContent;
    }
    return el;
}

function buildArtifactCard(artifact) {
    const col = createElement("div", "col-md-6");
    const card = createElement(
        "article",
        "card h-100 d-flex flex-column shadow-sm border-0"
    );
    card.id = artifact.id;

    if (artifact.image) {
        const img = createElement("img", "card-img-top");
        img.src = artifact.image;
        img.alt = artifact.imageAlt || artifact.title;
        img.loading = "lazy";
        card.appendChild(img);
    }

    const body = createElement("div", "card-body d-flex flex-column bg-light");
    body.appendChild(createElement("h5", "card-title", artifact.title));

    const metaParts = [artifact.role, artifact.timeframe].filter(Boolean);
    if (metaParts.length > 0) {
        body.appendChild(
            createElement("p", "card-subtitle mb-2 text-muted small", metaParts.join(" • "))
        );
    }

    body.appendChild(createElement("p", "card-text", artifact.description));

    if (Array.isArray(artifact.skills) && artifact.skills.length > 0) {
        const skillsParagraph = createElement("p", "mt-auto mb-0 d-flex flex-wrap align-items-center gap-1");
        skillsParagraph.appendChild(createElement("strong", "me-1", "Skills:"));
        artifact.skills.forEach((skill) => {
            skillsParagraph.appendChild(createElement("span", "badge bg-secondary", skill));
        });
        body.appendChild(skillsParagraph);
    }

    card.appendChild(body);

    if (Array.isArray(artifact.links) && artifact.links.length > 0) {
        const footer = createElement("div", "card-footer mt-auto d-flex flex-wrap justify-content-center gap-2");
        artifact.links.forEach((link) => {
            const anchor = createElement("a", "btn btn-sm btn-light", link.label);
            anchor.href = link.url;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            footer.appendChild(anchor);
        });
        card.appendChild(footer);
    }

    col.appendChild(card);
    return col;
}

function renderArtifacts(containerId = "artifacts", items = ARTIFACTS) {
    const container = document.getElementById(containerId);
    if (!container) {
        return;
    }

    const fragment = document.createDocumentFragment();
    items.forEach((artifact) => {
        fragment.appendChild(buildArtifactCard(artifact));
    });
    container.replaceChildren(fragment);
}

document.addEventListener("DOMContentLoaded", () => {
    renderArtifacts();
});
