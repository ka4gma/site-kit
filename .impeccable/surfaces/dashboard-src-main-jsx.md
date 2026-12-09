---
version: 1
slug: "dashboard-src-main-jsx"
primary_target: "dashboard/src/main.jsx"
related_targets: []
---

Scope: dashboard (projects list, project detail, themes). Mode: Operate. Single daily user (studio owner); job: see which project needs attention and what is missing.

## Direction contract

THESIS: The project list is a paint fan deck: each project a blade carrying its client's real theme colours and an attention code. Refuses the grey status table with one accent.

OWN-WORLD: Matte white card ground, ink near-black text, hairline card edges. Colour comes from the clients' own theme primitives on each blade's top band; attention codes in red / amber / green ink only where they mean severity. Dense tabular numerals, compact sans, chip-code labels like a fan deck's colour codes.

STORY: Owner opens, sees the fan with the worst projects pushed forward, reads the code, opens the blade, sees what's missing.

FIRST VIEWPORT: Standard top nav (Site Kit, Projetos, Temas). Below, the fan: 8 blades side by side, slight overlap, sorted by attention, worst raised; each blade = theme colour band, name, code (loose values total), phase badge. Below, sortable triage table with the same order.

FORM: Paint fan deck (leque de cores), position 6 of 7 grounded list. seed:5dab790f7caf00e4 (degraded roll, no challengers).

SIGNATURE: Hover/focus on a blade lifts it out of the fan; the table row highlights in sync.
