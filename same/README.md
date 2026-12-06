# same? — prototype 0.1

English-first responsive web game based on the approved purple/mint brain mascot concept.

## Run
1. Install Node.js 18 or newer.
2. In this folder run `npm start` (no dependencies to install).
3. Open http://localhost:3000. Use **Same device** for a pass-and-play game, or **Two devices** to create a private room.
4. For phones on the same Wi-Fi, open `http://YOUR_COMPUTER_LAN_IP:3000` (allow port 3000 through the firewall if necessary). Share the link using that address, not localhost. For remote phones, deploy this Node server to a public HTTPS host and share the public link.

## Included
Five-question games, 300 unique English prompts, private room links, server-side hidden answers until reveal, shared smart matching (case, accents, common plurals, aliases and conservative single-edit typo detection against a built-in vocabulary), 100 XP per match, optional local emoji reactions, results sharing, local progress and pet evolution, and a one-question daily local challenge. No registration required. The 60-second label is an approximate duration, not a countdown or limit.

## Limitations
This is a development prototype, not a production-ready public service. The server holds rooms in memory for up to two hours after activity; restarts erase rooms. One Node process is needed (no horizontal scaling). Local progress is device-specific, not synced or per-friend. No real global statistics, rare matches, AI matching, remote reactions, accounts, analytics, PWA installation, or database yet. A player with an invite link can join an empty seat; no recovery after losing the session token. Both players advance a round. Production needs rate limits, privacy policy, accessibility/security review, persistent database and deployment. The standalone HTML demo supports same-device play only; use the project server for online play.

## Deploy a private beta on Render
Create a GitHub repository called `same-game`, upload these files at its root, then connect it to Render as a new **Web Service** (not a static site) or use the included Blueprint. Set build command `npm ci && npm test`, start command `npm start`, and health check `/health`. The application listens on the host-provided PORT. Use a single instance because game rooms are in memory. Once deployed, open the assigned HTTPS URL on two phones and test a private game. The free instance can sleep and restart; rooms are then lost. It is suitable for testing only, not public production. Avoid entering sensitive personal information in secret thoughts.

## Automated checks
`npm test` checks assets, health, two-player join, rejection of additional players and invalid tokens, answer secrecy, early reveal rejection, scoring, repeat reveal and completion of five rounds.

## Smart matching
Both online and local games use `match.js`. Recognized aliases and simple unambiguous typos count as full matches (100 XP). This is a deterministic English-first dictionary, not AI; unknown synonyms or more complex phrases may not match. Original answers remain visible exactly as submitted.

## Writing assistance
The secret-answer field supports device spellcheck and autocorrect where available. A single optional suggestion appears for recognizable typos or unambiguous partial words of at least four letters. The suggestion is based solely on the player's own input and a built-in English-first vocabulary, never on a prompt, other players' answers or popularity. Players may ignore it. No external spelling API or answer history is used by this feature.

## Game experience
A shared 300-question catalogue powers local, online and daily games. Five questions are sampled without repetition within a game. Results include synchronized card-flip styling, decorative confetti for a match and a Perfect Five title for five matches. Sound and vibration are optional, off by default and stored locally; browser support varies. Reduced-motion preferences are respected. Scoring remains 100 XP per match. No rarity labels or global percentages are awarded without real data; a persistent aggregate store and minimum sample size will be required for those rewards.

## Mobile reveal experience
Both local and online results now include an optional-to-skip 1.8-second visual 3–2–1 countdown, live round XP, matching-card emphasis and a final match-count meter. Reduced-motion mode skips the countdown. Online clients animate on receiving the revealed state; their countdown timing can differ by network latency/polling. No database or account changes. Final meter shows total matches rather than round order.

## Combos and Mystery Card
Play five standard rounds on one device or two. Each matching answer earns 100 base XP. The fifth card in a classic game earns double base XP if matched; three consecutive matches earn an additional 200 XP once per streak (a miss resets the streak). A perfect five earns 800 XP. Daily Challenge has no mystery card or combo. Shared scoring rules run on both client and server. No database or paid API required.

## Brain collection
The former animal pet is replaced by four original lightweight SVG brain variants: Baby Brain (0 XP), Cool Brain (500 XP), Super Brain (2,000 XP), Legendary Brain (5,000 XP). Existing local XP carries over automatically. An evolution notice appears after a completed game crosses a threshold; the collection displays locked/unlocked stages and the next XP goal. Progress remains browser-local and is not shared or synchronized across devices. No database or paid API required. The existing homepage hero artwork remains unchanged.

## Emoji Match, personal records and share cards
Emoji Match offers five secret-choice rounds from 100 cards with eight choices each, online or pass-and-play. Server validates choices and compares exact emoji strings. Local records track best classic/emoji XP, best streak and perfect five-card games from this update onward. The score card exports a 1080×1920 story or 1080×1080 square PNG, with aggregate results and public URL only, never private answers or room tokens. Native sharing depends on browser support; PNG download and copy link are alternatives. No database or paid APIs.

## More game modes
Mind Reader alternates the actual-answer player and the guessing player over five rounds, drawn from 30 prompts, on one or two devices. Correct predictions earn 150 XP without mystery or combo bonuses. Custom Cards accepts one to five distinct questions, maximum 120 characters each, on one or two devices. Custom prompts are visible to both players but their answers remain secret until reveal. Party Mode is a separate five-round pass-and-play mode for 3–8 players on one device; each matching pair earns one party point per player. Party scores are not added to XP or persistent records. Mind Reader and Custom Cards have separate local records. No extra services or database.

## Connection, achievements, themes and rematches
The result displays a game-only coincidence percentage (not psychological compatibility). Nine achievements are saved locally; earlier XP and matches can qualify, while mode history and prediction counts start with this update. Party Star is a device-level group achievement for a completed party with at least one match. Classic offers eight themes; the others retain their own decks. Online rematch requires both players to opt in and keeps the same room and player tokens, incrementing a game ID to prevent stale requests or duplicate credits. Fresh questions are selected when available; custom cards reuse their deck. Active rooms are still in memory and disappear when the server restarts.

## Social polish
Optional predictions appear in 20% of eligible five-card typing/emoji games (one round only). They never block reveals or affect XP. Crazy Card replaces a middle prompt in 30% of random classic games, preserving the existing final Mystery Card and scoring. Nicknames are optional, local or shared inside private rooms; online reactions are visible to the other player via state polling and reset each round. No names or reactions are persisted on the server after room expiry. No external services.

## Friendship challenges and wardrobe
Five shareable public themed challenges ask players to aim for five matches. Challenge links open a themed landing screen, then the standard five-round typing setup; they are not private room invitations or global leaderboard entries. The theme can still be changed in setup. Seven cosmetic looks (including Classic) can be equipped locally once XP thresholds are met; unlocking never spends XP and does not change scoring. Existing XP qualifies, no purchases or server persistence. New look notices appear when completed games cross a threshold.

## Session resilience
The host's private room URL is now retained in the address bar, enabling refresh recovery in the same browser tab using its saved session token. Starting a local game clears that room URL. Expired or invalid online sessions stop polling and show a restart screen; delayed room creation/join responses are ignored after navigation. Server restarts still remove in-memory rooms.

## Language
English and Spanish are selectable from the home screen and settings; preference is stored locally, initially using browser language. Built-in prompt IDs stay in English internally and are translated for display, including 300 classic, 30 Mind Reader, 20 emoji, 8 crazy and 10 additional couples prompts. Custom questions and answers are not translated. Spanish-English aliases cover selected common words, not universal translation; English-only autocomplete suggestions are disabled in Spanish. UI localization uses exact labels and dynamic patterns; browser-generated messages may still use device language.

## Installable web app (PWA)
The public HTTPS site is installable with a standalone manifest and app icons. Use Install app on the home screen or the browser's install/add-to-home-screen menu. On iPhone, use Safari Share > Add to Home Screen and enable Open as Web App if offered. After an initial successful online visit and service worker installation, the public shell and local game modes are available offline, subject to browser storage. Private online rooms need connectivity; POST/API requests and private URLs are never cached. The app does not force-update during play: close other same? windows and reopen to pick up a new worker. Bump the CACHE version in sw.js with future shell changes. XP and preferences remain local to the browser or installed web app's storage; transfers between separate browser contexts are not guaranteed. No account or payment system added.

## Expanded Emoji Mode
100 bilingual cards across 11 themes, eight options per card. Five different themes per game when available. The local browser keeps up to 40 recent question IDs; online hosts submit that history and the private room keeps a rolling history for rematches. Only built-in question IDs are accepted; no private answers stored in history. This does not synchronize history across devices or unrelated rooms hosted by someone else.

## Emoji themes
Emoji Mode now offers Random plus all eleven existing categories, in the same setup screen as device selection. A specific theme stays selected in rematches. In small themed pools, all unseen cards are prioritized; if fewer than five remain, the least recently seen cards are reused. Each individual game still has five distinct questions. Mixed Random games retain five different categories and the 40-card rolling history.

## Quick Match retired
Quick Match is no longer available. Standard online games use five rounds; Daily Challenge remains a single-card local game and Custom Cards may contain one to five questions. Existing XP, records and unlocked achievements are retained; Explorer now requires the six remaining modes.

## Expanded answer equivalence
Common English/Spanish diminutives, synonyms, regional terms, plurals and abbreviations map to explicit concepts (dog/doggy/doggie/perrito). Distinct answers such as dog/puppy, dog/hot dog and cat/kitten remain separate. This is a conservative dictionary, not unrestricted semantic AI. Emoji matches are unchanged.

## Double SAME
In five-card Typing and Emoji modes, a matched answer with a curated related question has a 30% chance to unlock one immediate bonus card per game. Both players answer privately; matching gives 200 extra XP. The bonus never changes the five normal matches, streak, combo, mystery card or percentage. No bonus on daily, mind, custom, or party modes. Related emoji cards use existing validated choices. Online rooms enable this feature when both clients advertise support. No new service or database.
