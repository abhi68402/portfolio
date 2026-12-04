// Snapshot of Vyu's seat data (github.com/abhi68402/vyu @ 2185111, js/data.js), written by
// scripts/vyu-snapshot.mjs. Do not edit by hand; re-run the script to refresh.

export const TIERS = {
 "classic": {
  "label": "Classic",
  "seatW": 0.55,
  "pitch": 1,
  "eye": 1.15,
  "color": "#8a1520",
  "style": "std"
 },
 "prime": {
  "label": "Prime",
  "seatW": 0.56,
  "pitch": 1.05,
  "eye": 1.15,
  "color": "#a01a28",
  "style": "std"
 },
 "semi": {
  "label": "Semi recliner",
  "seatW": 0.66,
  "pitch": 1.35,
  "eye": 1.08,
  "color": "#7a2230",
  "style": "recliner"
 },
 "recliner": {
  "label": "Recliner",
  "seatW": 0.8,
  "pitch": 1.7,
  "eye": 1.02,
  "color": "#5a3322",
  "style": "recliner"
 },
 "lounger": {
  "label": "Lounger",
  "seatW": 0.74,
  "pitch": 1.85,
  "eye": 0.95,
  "color": "#6b4430",
  "style": "recliner"
 },
 "balcony": {
  "label": "Balcony",
  "seatW": 0.55,
  "pitch": 0.95,
  "eye": 1.15,
  "color": "#86222a",
  "style": "std"
 },
 "motion": {
  "label": "4DX Motion",
  "seatW": 0.62,
  "pitch": 1.35,
  "eye": 1.18,
  "color": "#1f3654",
  "style": "motion"
 }
};

export const THEATRES = [{"id":"prasads","name":"Prasads Multiplex","short":"Prasads","area":"Necklace Road","source":"bms","tags":["PCX · India's largest screen","Barco Laser"],"vyuHall":0,"screens":[{"name":"PCX Screen","format":"PCX","immersive":true,"atmos":true,"screenNote":"98.6 ft wide (hyderabadtheatres.com); earlier reports said 101.6 × 64 ft","screen":{"w":30.05,"h":18.93,"bottom":0.9,"curve":0},"firstRow":11,"riser":0.5,"rtl":true,"sections":[{"name":"Gold","grid":[{"tier":"prime","label":"Gold","rows":["N  ooooooooooooooooooooooooooooooooooooooooooooooo","M  ooooooooooooooooooooooooooooooooooooooooooooooo","L  ooooooooooooooooooooooooooooooooooooooooooooooo","K  ooooooooooooooooooooooooooooooooooooooooooooooo","J  ooooooooooooooooooooooooooooooooooooooooooooooo","I  ooooooooooooooooooooooooooooooooooooooooooooooo","H  ooooooooooooooooooooooooooooooooooooooooooooooo","G  ooooooooooooooooooooooooooooooooooooooooooooooo","F  ooooooooooooooooooooooooooooooooooooooooooooooo","E  ooooooooooooooooooooooooooooooooooooooooooooooo","D  .ooooooooooooooooooooooooooooooooooooooooooooo","C  ...ooooooooooooooooooooooooooooooooooooooooo","B  ....ooooooooooooooooooooooooooooooooooooooo","A  .......oooooooooooooooooooooooooooooooooo"]}]}]}]},{"id":"amb","name":"AMB Cinemas","short":"AMB Cinemas","area":"Gachibowli","source":"bms","tags":["Barco HDR","Loungers","Luxe"],"vyuHall":0,"screens":[{"name":"HDR by Barco","format":"HDR","atmos":true,"screenNote":"60.3 ft wide (hyderabadtheatres.com); height estimated","screen":{"w":18.38,"h":9.69,"bottom":1.2,"curve":0},"firstRow":4.6,"riser":0.36,"sections":[{"name":"Stalls","grid":[{"tier":"prime","label":"Platinum","rows":["A  .......oooooooooooooo"]},{"tier":"classic","label":"Gold","rows":["B  oooo.oooooooooooooo.oooooooo","C  oooo.oooooooooooooo.oooooooo","D  oooo.oooooooooooooo.oooooooo","E  oooo.oooooooooooooo.oooooooo","F  oooo.oooooooooooooo.oooooooo","G  oooo.oooooooooooooo.oooooooo","H  oooo.oooooooooooooo.oooooooo","-","I  oooo.oooooooooooooo.ooooooo","J  oooo.oooooooooooooo.ooooooo","K  oooo.oooooooooooooo.ooooooo","L  oooo.oooooooooooooo.ooooooo","M  oooo.oooooooooooooo.ooooooo","N  oooo.oooooooooooooo.ooooooo","O  oooo.oooooooooooooo.ooooooo","P  oooo.oooooooooooooo.ooooooo"]},{"tier":"lounger","label":"Loungers","colW":0.66,"rows":["Q  .....ooo.ooooooooooo.ooooo"]}]}]}]},{"id":"sudarshan","name":"Sudarshan 35mm","short":"Sudarshan 35mm","area":"RTC X Roads","source":"bms","tags":["Single screen","Two balconies"],"vyuHall":0,"screens":[{"name":"Main Screen · 35mm","format":"35MM","screenNote":"55 ft wide, Scope 2.39:1 (hyderabadtheatres.com)","screen":{"w":16.76,"h":7.01,"bottom":2.2,"curve":0},"firstRow":7,"riser":0.14,"colW":0.5,"sections":[{"name":"Stalls","grid":[{"tier":"prime","label":"First Class","prefix":"First","price":150,"rows":["C  .oooooooooooooooooooooooooooooooooooooooo","B  .oooooooooooooooooooooooooooooooooooooooo","A  oooooooooooooooooooooooooooooooooooooooooooo"]},{"tier":"classic","label":"Second Class","prefix":"Second","price":100,"rows":["G  oooooooooooooooo....oooooooooooooooo","F  oooooooooooooooo....ooooooooooooooooo","E  ooooooooooooooooo....ooooooooooooooooo","D  ooooooooooooooooo....ooooooooooooooooo","C  oooooooooooooooooo....oooooooooooooooooo","B  oooooooooooooooooooo....ooooooooooooooooooo","A  .oooooooooooooooooooooooooooooooooooooooooo"]}]},{"name":"Lower Balcony","balcony":{"lift":2.9,"overhang":3},"riser":0.3,"grid":[{"tier":"balcony","label":"Lower Balcony","prefix":"Lower","price":200,"rows":["H  ooooooooooooo.oooooooooooooo.ooooooooooooo","G  oooooooooooo..oooooooooooooo....oooooooooooo","F  oooooooooooo..oooooooooooooo....oooooooooooo","E  oooooooooooo..ooooooooooooooo...oooooooooooo","D  oooooooooooo..ooooooooooooooo...oooooooooooo","C  oooooooooooo..ooooooooooooooo...oooooooooooo","B  oooooooooooo..oooooooooooooooo...ooooooooooo","A  .oooooooooooooooooooooooooooooooooooooooo"]}]},{"name":"Upper Balcony","balcony":{"stack":true,"lift":0.8,"gap":1},"riser":0.3,"grid":[{"tier":"balcony","label":"Upper Balcony","prefix":"Upper","price":200,"pitch":0.9,"rows":["Q  .......oooooo..oooo.........ooo...oooooo","P  ......oooooo..ooo..........ooo...oooooo","O  ....oooooooo..oooooooooooooooo...oooooooo","N  ....oooooooo..oooooooooooooooo...oooooooo","M  ....oooooooo..oooooooooooooooo...oooooooo","L  ....oooooooo..oooooooooooooooo...oooooooo","K  ....oooooooo..oooooooooooooooo...oooooooo","J  ....oooooooo..oooooooooooooooo...oooooooo","I  ....oooooooo..oooooooooooooooo...oooooooo","H  ....oooooooo..oooooo.....oooooo..oooooooo","G  ....oooooooo..oooooo.....oooooo..oooooooo","F  ....oooooooo..oooooo.....oooooo..oooooooo","E  .ooooooooooo..oooooo.....oooooo..ooooooooo","D  .ooooooooooo..ooooooooooooooo..ooooooooooo","C  .ooooooooooo..ooooooooooooooo..ooooooooooo","B  .ooooooooooo..ooooooooooooooo..ooooooooooo","A  .ooooooooooo..ooooooooooooooo..ooooooooooo"]}]}]}]}];
