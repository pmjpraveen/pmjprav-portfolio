/** 9×9 pixel plants for the sidebar. Letters index PALETTE; "." is empty. */
export const PALETTE: Record<string, string> = {
  l: "#b5dc5a", // lime
  g: "#7bc96f", // leaf
  G: "#3f9e5a", // stem, dark leaf
  b: "#5b8def", // blue
  B: "#2f4a9e", // navy
  p: "#ec7fb0", // pink
  P: "#c2487f", // dark pink
  r: "#e0534a", // red
  R: "#a8322f", // dark red
  o: "#e8963a", // orange
  O: "#b8692a", // clay
  y: "#f2c94c", // yellow
  v: "#b66bf0", // violet
  w: "#c9b6f2", // lilac
  t: "#4fc1b0", // teal
  T: "#2b8f84", // dark teal
  c: "#ecdcb0", // cream
  s: "#7a4a2b", // soil, bark
};

export const PLANTS: string[][] = [
  // 1 seedling in a blue pot
  [".gg...gg.", "gGGg.gGGg", ".gGgGgGg.", "..gGGGg..", "....G....", "....G....", ".bbbbbbb.", ".bBBBBBb.", "..BBBBB.."],
  // 2 saguaro in an orange pot
  ["....g....", "...gGG...", ".g.gGG.g.", ".gGgGGgG.", ".gGgGGgG.", "..GGGGG..", "...gGG...", "..ooooo..", "..OOOOO.."],
  // 3 tulip
  ["..r.r.r..", "..rRrRr..", "..rrrrr..", "...rrr...", "....G....", ".g..G..g.", ".gG.G.Gg.", "..gGGGg..", "....G...."],
  // 4 sunflower
  ["..y.y.y..", ".yyyyyyy.", ".yyOOOyy.", ".yyOOOyy.", ".yyyyyyy.", "..y.G.y..", "....G....", ".gg.G.gg.", "...gGg..."],
  // 5 daisy
  ["..w.w.w..", ".wwwwwww.", "wwwyyywww", ".wwwwwww.", "..w.G.w..", "....G....", ".g..G.g..", "..gGGGg..", "....G...."],
  // 6 succulent in a yellow pot
  [".........", "...t.t...", "..tTtTt..", ".tTtTtTt.", "..tTtTt..", "...ttt...", "..yyyyy..", "...yOy...", "...OOO..."],
  // 7 mushroom
  ["...rrr...", ".rrrcrrr.", "rrcrrrcrr", "rrrrrrrrr", ".RRRRRRR.", "...ccc...", "...ccc...", "...ccc...", "..sssss.."],
  // 8 pink bow flower
  ["P.......P", "pp.....pp", "pppp.pppp", ".pppPppp.", "..ppPpp..", "...pPp...", "..pp.pp..", "..P...P..", "........."],
  // 9 lavender
  ["...v.v...", "..vwvwv..", "...vwv...", "..vwvwv..", "...vwv...", "....G....", ".g..G..g.", "..gGGGg..", "....G...."],
  // 10 monstera in a pink pot
  [".g.....g.", "gGg.l.gGg", "gGGgGgGGg", ".gGGGGGg.", "..gGGGg..", "....G....", "..ppppp..", "...pPp...", "...PPP..."],
  // 11 bamboo in a teal pot
  ["..g.l.g..", "..G.g.G..", ".gG.G.Gg.", "..G.G.G..", "..G.G.G..", "..G.G.G..", "..G.G.G..", ".ttttttt.", ".tTTTTTt."],
  // 12 bonsai in a blue pot
  ["..ggg.g..", ".gGgGgGg.", "gGgGGgGgg", ".gGsGsGg.", "...sss...", "....s....", "...sss...", "..bbbbb..", "..BBBBB.."],
  // 13 berry bush in an orange pot
  [".g.ggg.g.", "gGgGGGgGg", "gGrGgGrGg", ".gGgGgGg.", "..gGrGg..", "...gGg...", "..ooooo..", "...OOO...", "........."],
  // 14 fern in a teal pot
  ["....l....", "..g.g.g..", ".gg.G.gg.", "..gGGGg..", ".gg.G.gg.", "..g.G.g..", "....G....", "..ttttt..", "..TTTTT.."],
  // 15 blue sprite plant
  [".p.....p.", ".b.....b.", "bbb.b.bbb", ".bbbBbbb.", "..bbpbb..", ".bbbbbbb.", "..bb.bb..", "...b.b...", "..bb.bb.."],
];
