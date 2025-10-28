# RPG-Battle-Simulator

develop a browser-based Role-Playing Game (RPG) simulation using pure JavaScript, HTML, and CSS.
The game will run entirely in the browser console or a minimal UI (like buttons and text panels).

The goal is to demonstrate understanding of core JavaScript concepts — arrays, objects, functions, loops, conditionals, and DOM manipulation — while creating a fun, functional, and extensible mini game.

🧭 Project Requirements (as defined by your “employer”)
🏰 1. Game Theme

A fantasy RPG featuring:

A Hero (controlled by the player)

A Monster (controlled by the computer)

Both have stats like:

name

health

attackPower

defense

magic or specialAbility

⚔️ 2. Core Mechanics

Combat System

The player and monster take turns attacking.

Damage is calculated using a formula that includes attack and defense.

The first to reach 0 health loses.

Actions

Player can choose between:

Attack

Heal

Use Special Move

Run (ends the game early)

Each turn is followed by the monster’s automatic counterattack.

Randomization

Add small random variations to attacks or critical hits (e.g., ±10%).

Victory/Defeat Conditions

Display a message announcing whether the player won or lost.

🧠 3. Code Requirements

Use objects to represent the player and monster.

Use functions for all actions (attack, heal, special move, etc.).

Use if/else statements to control game logic.

Use loops to handle repeated turns.

Use arrays for storing items or move options.

Output results via:

Console logs (for now)

or a simple HTML interface (later).

🖼️ 4. Visual/UI Requirements (for Preview)

For the preview image, imagine the final version looks like a simple retro RPG battle screen.
I want the image to show:

A Hero on the left and a Monster on the right.

A text box at the bottom showing something like:

“Hero attacks the Dragon for 10 damage!”
“Dragon’s turn…”

A status bar for each character showing name and health.

Essentially:
🧝‍♂️ Hero (HP: 45/60)    🐉 Dragon (HP: 30/80)

[Attack] [Heal] [Special] [Run]

