import type { BlogBlock } from './types';

/** Search questions answered where the existing guide already covers the subject. */
export const KEYWORD_TOPIC_ADDITIONS: Record<string, BlogBlock[]> = {
  'are-wardogs-cheats-safe': [
    { type: 'h2', text: 'What people mean by Wardogs cheating' },
    { type: 'p', text: 'Wardogs cheating can describe several different issues: unauthorized software, abuse of a game exploit, or behavior that only looks suspicious in a clip. Each has different evidence and rules. If you are assessing a product, read its actual feature list and the game provider’s current terms. If you are reporting another player, keep the unedited match context and use the official reporting path rather than assuming one unusual shot proves the cause.' },
  ],
  esp: [
    { type: 'h2', text: 'What does “Wardogs wallhack” usually mean?' },
    { type: 'p', text: 'People often use wallhack as a broad name for player ESP that displays markers when a player is behind cover. That search term does not describe every setting in a specific product. Check whether the current listing names boxes, skeletons, distance, visibility filters, and team colors, then test only the options your tier actually includes. A clear feature list is more useful than a label that suggests every hidden object is visible.' },
  ],
  vehicles: [
    { type: 'h2', text: 'Vehicle ESP, FOB markers, and hazards are different categories' },
    { type: 'p', text: 'People looking for Wardogs vehicle ESP may mean labels for nearby trucks, helicopters, or tanks. Wardogs FOB ESP refers to base locations rather than the vehicles moving around them. Mine ESP, grenade ESP, and other throwables markers are yet another category: they concern short-lived hazards, not transport. A useful comparison asks which categories the current product actually lists, whether each can be filtered, and how its labels behave at distance. Do not infer that a player ESP or radar feature automatically includes helicopter ESP, tank ESP, FOB markers, or explosives. Check the current module list and ask support about anything the listing does not name.' },
  ],
  'map-overlay': [
    { type: 'h2', text: 'Map overlay versus a mortar calculator' },
    { type: 'p', text: 'A Wardogs map overlay can help organize positions and routes. A mortar calculator is a separate tool that would need its own inputs, output, and current compatibility checks. A map marker alone does not calculate a shot. If you are comparing products for mortar use, ask whether the listing explicitly includes a calculator, what information it needs, and whether it works in the current game build. Keep this distinction in mind when reading competitor screenshots: a map with bearings is not proof that the product computes a reliable firing solution.' },
  ],
  'wardogs-anti-cheat-undetected': [
    { type: 'h2', text: 'Which anti-cheat does Wardogs currently list?' },
    { type: 'p', text: '[Steam’s Wardogs store page](https://store.steampowered.com/app/1867240/WARDOGS/) currently lists Elytra as the game’s kernel-level anti-cheat. Older Wardogs cheat discussions may mention Easy Anti-Cheat, so check the date and game version before relying on them. For a current Wardogs anti-cheat question, start with the official listing and the latest game notice. A seller’s compatibility badge describes its own product status; it does not replace the game’s information or guarantee future account safety.' },
  ],
};
