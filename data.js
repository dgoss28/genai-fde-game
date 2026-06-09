// Combines the per-deck card arrays (loaded before this file) into one CARDS list.
// Each deck file defines one global array; this concatenates whatever is present
// so decks can be added/removed by just editing the <script> tags in index.html.
const CARDS = [].concat(
  typeof CARDS_GENAI_1 !== "undefined" ? CARDS_GENAI_1 : [],
  typeof CARDS_GENAI_2 !== "undefined" ? CARDS_GENAI_2 : [],
  typeof CARDS_CODING  !== "undefined" ? CARDS_CODING  : []
);
