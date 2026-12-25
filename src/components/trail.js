// The ridge the hiker walks along, as [across, down] points from left to right. The pictures of
// the mountains were drawn from these same numbers, so change both together.
// `peaks` are the years, oldest first. `now` is how far past the last one
// the hiker has come today, still on the way up. `view` is the part
// of the drawing in the picture: left, top, width, height.
export const WIDE = {
  ridge: [
    [-760, 560],
    [-420, 520],
    [-200, 500],
    [-60, 462],
    [40, 418],
    [104, 376],
    [140, 368],
    [176, 390],
    [228, 424],
    [300, 376],
    [372, 332],
    [402, 306],
    [436, 300],
    [470, 322],
    [526, 358],
    [598, 306],
    [664, 254],
    [692, 234],
    [726, 228],
    [760, 250],
    [814, 288],
    [880, 236],
    [946, 180],
    [976, 157],
    [1010, 150],
    [1036, 168],
    [1072, 194],
    [1120, 156],
    [1196, 96],
    // From here on it only goes up, however wide the window is.
    [1256, 58],
    [1330, 38],
    [1400, -2],
    [1476, -22],
    [1556, -60],
    [1640, -78],
    [1720, -112],
    [1810, -132],
    [1900, -164],
    [2000, -184],
    [2110, -220],
    [2260, -250],
  ],
  view: '-692 -300 2892 1020',
  peaks: [140, 436, 726, 1010],
  now: 1196,
}
export const PHONE = {
  ridge: [
    [-20, 196],
    [18, 178],
    [40, 162],
    [54, 158],
    [68, 168],
    [82, 176],
    [104, 154],
    [122, 134],
    [136, 129],
    [150, 140],
    [164, 149],
    [186, 125],
    [204, 105],
    [218, 100],
    [232, 111],
    [246, 120],
    [268, 94],
    [286, 73],
    [300, 68],
    [314, 79],
    [326, 87],
    [344, 68],
    [364, 46],
    [384, 26],
    [410, 0],
  ],
  view: '0 -6 390 242',
  peaks: [54, 136, 218, 300],
  now: 358,
}

/** How far down the ridge is at a point across. */
export function ridgeAt({ ridge }, x) {
  const next = Math.max(
    1,
    ridge.findIndex(([at]) => at >= x),
  )
  const [[x0, y0], [x1, y1]] = [ridge[next - 1], ridge[next]]
  return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
}
