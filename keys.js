/* Rob Run purple + gold keys.
   After a game patch, fix the numbers here; the site updates itself.
   drills  : metaforge.app/rob-run/heists
   cargo   : pro-robrun.ru/en/guides (Art Gallery: robrunwiki.net)
   cameras : robrunwiki.net
   door    : pro-robrun.ru/en/guides, robrunwiki.net
   alarm   : metaforge.app, pro-robrun.ru (cottages)
   whole-building cargo : robrunguide.net
   All checked Dec 17, 2026.

   cargo = null means nobody has published it, and the box is hidden. Don't guess.
   alarmBox = where the alarm box is; leave it out if the building has none.
   cargo.count = how many spawn in the room, cargo.items = [how many, what it is] */

const DATA_CHECKED = "Dec 17, 2026";

const gunCargo   = { count:"2-4", items:[["2","Weapon Parts Box (uncommon or epic)"],["0-2","Random cargo"]] };
const equipCargo = { count:"2-4", items:[["2","Equipment Crate (uncommon or epic)"],["0-2","Random cargo"]] };

const KEYS = [
  // ---------- purple ----------
  { id:"gas-left", door:"Press E on the control box on the lift post in the workshop. Take the stairs under the lift, purple door is on your right.", color:"purple", type:"Room key", name:"Gas Station", room:"Purple basement room", area:"Downtown",
    drills:1, cams:0, map:"gas-left", cargo:{ count:"4" } },
  { id:"cottage-5", door:"Living room with the yellow walls. Wooden door behind the sofa, between the two gun paintings.", color:"purple", type:"Room key", name:"Cottage No. 5", room:"Locked room", area:"Loraine Hills",
    drills:1, cams:0, alarmBox:"outside the house", cargo:{ count:"1-3" } },
  { id:"pharmacy-dt", door:"In the back area, at the end and around the corner.", color:"purple", type:"Room key", name:"Pharmacy", room:"Locked room", area:"Downtown",
    drills:1, cams:1, cargo:{ count:"2-3", extra:"2 in the room, 1 more can spawn in the back corridor." } },
  { id:"pharmacy-sb", door:"Back room corridor. Grey door with an electronic lock.", color:"purple", type:"Room key", name:"Pharmacy", room:"Locked room", area:"Sunny Beach",
    drills:1, cams:1, cargo:{ count:"2-3", extra:"2 in the room, 1 more can spawn in the back corridor." } },
  { id:"conv-dt", color:"purple", type:"Room key", name:"Convenience Store", room:"Locked room", area:"Downtown",
    drills:1, cams:1, cargo:{ count:"1" } },
  { id:"conv-sb", door:"Right by the back entrance, next to the green lockers.", color:"purple", type:"Room key", name:"Convenience Store", room:"Locked room", area:"Sunny Beach",
    drills:1, cams:1, cargo:{ count:"1-2", extra:"1 in the room, 1 more can spawn in the utility room." } },
  { id:"equip-dt", door:"Barred door at the back of the shop, right of the counter, by the red wall.", color:"purple", type:"Room key", name:"Equipment Store", room:"Locked room", area:"Downtown",
    drills:2, cams:0, cargo:equipCargo },
  { id:"equip-sb", door:"Barred door behind the counter, left of the red wall with the Gear Storm logo. The seller stands right in front of it.", color:"purple", type:"Room key", name:"Equipment Store", room:"Locked room", area:"Sunny Beach",
    drills:2, cams:0, cargo:equipCargo },
  { id:"gun-dt", door:"Barred door right of the counter, in the corner by the window.", color:"purple", type:"Room key", name:"Gun Shop", room:"Locked room", area:"Downtown",
    drills:2, cams:0, cargo:gunCargo },
  { id:"gun-sb", door:"Barred door right of the counter, behind the white brick column.", color:"purple", type:"Room key", name:"Gun Shop", room:"Locked room", area:"Sunny Beach",
    drills:2, cams:0, cargo:gunCargo },
  { id:"hotel", door:"Glass door to the left of the reception desk.", color:"purple", type:"Room key", name:"Reef Hotel", room:"Locked room", area:"Sunny Beach",
    drills:2, cams:2, cargo:{ count:"4", items:[["2","Closed Money Bag (uncommon)"],["2","Other cargo"]] } },

  // ---------- gold ----------
  { id:"gas-right", door:"Press E on the control box on the lift post in the workshop. Take the stairs under the lift, gold door is on your left.", color:"gold", type:"Room key", name:"Gas Station", room:"Gold basement room", area:"Downtown",
    drills:2, cams:0, map:"gas-right", cargo:{ count:"7" } },
  { id:"strip", door:"Dark panelled door with a wooden inlay in the middle.", color:"gold", type:"Room key", name:"Strip Club", room:"VIP room", area:"Sunny Beach",
    drills:2, cams:3, alarmBox:"electrical panel", cargo:null },
  { id:"cottage-3", door:"Around the side of the house, down the stairs with the railing. Door at the bottom.", color:"gold", type:"Keycard", name:"Cottage No. 3", room:"Basement", area:"Loraine Hills",
    drills:2, cams:1, alarmBox:"outside the house", cargo:{ count:"~8" } },
  { id:"grand", door:"West side of the lobby. Wooden door at the back of the lounge with the white armchairs.", color:"gold", type:"Keycard", name:"Grand Hotel", room:"Secret warehouse", area:"Sunny Beach",
    drills:2, cams:2, cargo:{ count:"10", where:"in the whole building" } },
  { id:"gallery", color:"gold", type:"Keycard", name:"Art Gallery", room:"Vault", area:"Palmside",
    drills:2, cams:3, cargo:{ count:"8", where:"in the whole building", items:[["","Golden Statue"]] } },
  { id:"police", color:"gold", type:"Keycard", name:"Police Station", room:"Locked room", area:"Palmside",
    drills:3, cams:1, cargo:{ count:"3-10", where:"in the whole building" } },
];
