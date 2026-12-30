// Flat colors that stand in for photos when a story has no image.
const COLORS = [
  '#4a6885', // slate blue
  '#b98a45', // ochre
  '#5f7d55', // moss
  '#7a5273', // plum
  '#38807c', // teal
  '#b0683f', // clay
  '#968f7c', // stone
  '#555c9c', // indigo
  '#86a5b5', // haze
]

function hash(text) {
  let total = 0
  for (const char of String(text)) {
    total = (total * 31 + char.charCodeAt(0)) >>> 0
  }
  return total
}

/**
 * One color per "photo". The timeline picks the starting color and each story
 * takes the next one, so neighbors always differ and a story has the same
 * color on its card and on its timeline's page.
 * @param {string} timelineId
 * @param {number} position 0 for the newest story, 1 for the one before it...
 */
export function placeholderColor(timelineId, position) {
  return COLORS[(hash(timelineId) + position * 2) % COLORS.length]
}
