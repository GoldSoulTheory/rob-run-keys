/* Clan, raiding and farm numbers. Source: the ROB RUN Businesses community spreadsheet, snapshot early December 2026.
   To fix a number after a patch, edit it here. */
const INFO_CHECKED = "early December 2026";

const CLAN = {
  cycle: "Business fights run on a 4-hour cycle. A business can be fought over again the very next cycle.",
  tiers: [
    { name: "Small",  fight: "3v3",   claim: "$50,000",  hour: "$83,333",  four: "$333,332",
      list: [["Café",["Ocean Breeze","Rusty Burgers"]],["Pharmacy",["East","West"]],["Convenience Store",["East","West","Bridge"]],["Gun Shop",["East","West"]],["Equipment Store",["East","West"]],["Electronics Store",["East","West"]],["Hotel",["Seasons","Reef"]]] },
    { name: "Medium", fight: "6v6",   claim: "$100,000", hour: "$166,667", four: "$666,668",
      list: [["Gas Station"],["Strip Club"],["Jewelry Store",["East","West"]]] },
    { name: "Large",  fight: "12v12", claim: "$200,000", hour: "$300,000", four: "$1,200,000",
      list: [["Looty Bay Bank"],["Art Gallery"],["Grand Hotel"]] },
  ],
  district: "Districts are separate. Every district fight is 12v12 and a claim costs $200,000 to $500,000. They pay in tax cuts (8% / 12% / 16%) and faster laundering (+15% / about +20% / +30%) instead of money per hour."
};

const RAID = {
  // points per fuse
  fuses: { green: { pts: 1 }, purple: { pts: 3 }, gold: { pts: 5 } },
  // name, base defense, fuse slots
  structures: [
    ["Small House", 15, 27],
    ["Warehouse", 10, 15],
    ["Large Car Garage", 6, 12],
    ["Concrete Fence", 10, 9],
    ["Trailer", 5, 9],
    ["Grow Room", 5, 9],
    ["Workshop", 5, 9],
    ["Metal Fence", 5, 6],
    ["Car Garage", 4, 6],
    ["Chemical Laboratory", 3, 6],
    ["Mesh Fence", 2, 3],
  ],
};

// cut = how much of the 60 minute grow time the upgrade removes
const WEED = {
  minutes: 60, bags: 3, price: { green: 4000, purple: 6000, gold: 8000 },
  room: 250000, tableResearch: 30000, table: 40000,
  upgrades: [
    { id: "fan",  name: "Fan",        cut: .12, research: 100000, buy: 25000 },
    { id: "pump", name: "Water Pump", cut: .14, research: 200000, buy: 70000 },
    { id: "uv",   name: "UV Lamp",    cut: .24, research: 500000, buy: 250000 },
  ],
};
