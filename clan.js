/* Clan, raiding and farm numbers. Source: the ROB RUN Businesses community spreadsheet, snapshot early December 2026.
   To fix a number after a patch, edit it here. */
const INFO_CHECKED = "early December 2026";

const CLAN = {
  cycle: "Business fights run on a 4-hour cycle. A business can be fought over again the very next cycle.",
  tiers: [
    { name: "Small",  fight: "3v3",   claim: "$50,000",  hour: "$83,333",  four: "$333,332",
      list: ["Ocean Breeze Café","Rusty Burgers Café","Pharmacy: East","Pharmacy: West","Convenience Store: East","Convenience Store: West","Convenience Store: Bridge","Gun Shop: East","Gun Shop: West","Equipment Store: East","Equipment Store: West","Electronics Store: East","Electronics Store: West","Seasons Hotel","Reef Hotel"] },
    { name: "Medium", fight: "6v6",   claim: "$100,000", hour: "$166,667", four: "$666,668",
      list: ["Gas Station","Strip Club","Jewelry Store: East","Jewelry Store: West"] },
    { name: "Large",  fight: "12v12", claim: "$200,000", hour: "$300,000", four: "$1,200,000",
      list: ["Looty Bay Bank","Art Gallery","Grand Hotel"] },
  ],
  district: "Districts are separate. Every district fight is 12v12 and a claim costs $200,000 to $500,000. They pay in tax cuts (8% / 12% / 16%) and faster laundering (+15% / about +20% / +30%) instead of money per hour."
};

const RAID = {
  how: "Defense is the base number plus every fuse. Each decoder removes its own points and takes 12 seconds to plug in.",
  // name, base, fuse slots, all green, all purple, max (all gold), gold decoders at max
  structures: [
    ["Small House", 15, 27, 42, 96, 150, 30, "Biggest fuse box of the normal buildings"],
    ["Warehouse", 10, 15, 25, 55, 85, 17, ""],
    ["Large Car Garage", 6, 12, 18, 42, 66, 14, ""],
    ["Concrete Fence", 10, 9, 19, 37, 55, 11, ""],
    ["Trailer", 5, 9, 14, 32, 50, 10, "Starter home"],
    ["Grow Room", 5, 9, 14, 32, 50, 10, "Where the weed is"],
    ["Workshop", 5, 9, 14, 32, 50, 10, ""],
    ["Metal Fence", 5, 6, 11, 23, 35, 7, ""],
    ["Car Garage", 4, 6, 10, 22, 34, 7, ""],
    ["Chemical Laboratory", 3, 6, 9, 21, 33, 7, "Where the meth is"],
    ["Mesh Fence", 2, 3, 5, 11, 17, 4, "The gate"],
  ],
  structNote: "Bare means no fuses. Max means every slot holds a gold fuse. A real building sits somewhere between.",
  rarities: [
    { id: "green",  name: "Green",  tag: "Uncommon", pts: 1, fuse: "$20,000",  research: "$10,000",  decoder: "$1,000",
      fuseHow: "Unlock Tier I, buy at the Trade / Black Market laptop.", decHow: "Random loot in safes and cabinets." },
    { id: "purple", name: "Purple", tag: "Epic",     pts: 3, fuse: "$100,000", research: "$150,000", decoder: "$5,000",
      fuseHow: "Unlock Tier II.", decHow: "Barter only at Lenny's Motel: 3 green decoders + $10,000, or 1 filled Action Camera." },
    { id: "gold",   name: "Gold",   tag: "Legendary", pts: 5, fuse: "$250,000", research: "$500,000", decoder: "$40,000",
      fuseHow: "Unlock Tier III, or barter 1 purple fuse + $250,000 at Lenny's Motel.", decHow: "Random loot only. No barter, no shop." },
  ],
};

const FARMS = [
  { id: "weed", label: "Weed", color: "#8be04e",
    tiles: [["Grow cycle","60 min","about 40 with all upgrades"],["Bushes per room","36","6 tables × 6 bushes"],["Bags per bush","2–4","random each harvest"]],
    tables: [
      { title: "What it sells for",
        head: ["Item","Uncommon","Epic","Legendary","Sold to"],
        rows: [
          ["Harvest Bag (each)","$4,000","$6,000","$8,000","Fence"],
          ["Growing Bush, sold as-is","$20,000","$30,000","$40,000","Smuggler, the bush is gone"],
          ["Ripe Bush, sold whole","$30,000","$45,000","$60,000","Smuggler, ends its harvests"],
        ] },
      { title: "Setup and upgrades",
        head: ["Item","Research","Buy","What it does"],
        rows: [
          ["Grow Room","$150,000","$100,000","Holds 6 Grow Tables"],
          ["Grow Table (each)","$30,000","$40,000","Holds 6 bushes. Research is paid once."],
          ["Fan","$100,000","$25,000","+12% growth speed. Needs Tier I settlement."],
          ["Water Pump","$200,000","$70,000","+14% growth speed. Needs Tier II settlement."],
          ["UV Lamp","$500,000","$250,000","+24% growth speed. Needs Tier III settlement."],
        ],
        note: "All three upgrades fit on one table and add up to +50%. Upgrade buy prices are per table." },
    ] },
  { id: "meth", label: "Meth", color: "#3fe0ee",
    tiles: [["Reactor batch, Tier I","60 min","4 trays"],["Reactor batch, Tier II","53 min","6 trays"],["Reactor batch, Tier III","44.9 min","8 trays"]],
    tables: [
      { title: "What it sells for",
        head: ["Item","Uncommon","Epic","Legendary","Sold to"],
        rows: [
          ["Crystalline Concentrate (per tray)","$10,000","$15,000","$25,000","Smuggler"],
          ["Hard Crystals (each)","$30,000","$45,000","$75,000","Smuggler"],
          ["Crystalline Powder (per unit)","$1,000","$2,000","$4,000","Fence"],
          ["Reagent, sold raw","$20,000","$30,000","—","Smuggler"],
        ],
        note: "Uncommon reagent is Reagent Canisters, Epic is Quality Reagents." },
      { title: "Setup and upgrades",
        head: ["Item","Research","Buy","What it does"],
        rows: [
          ["Chemical Laboratory","$160,000","$110,000","The building. Holds the reactor, freezer, Lab Table and a rack."],
          ["Chemical Reactor, Tier I","$20,000","$40,000","4 cycles of 900 sec"],
          ["Chemical Reactor, Tier II","$150,000","$300,000","6 cycles of 530 sec"],
          ["Chemical Reactor, Tier III","$350,000","$700,000","8 cycles of 337 sec"],
          ["Industrial Freezer, Tier I","$15,000","$20,000","Holds 4 trays"],
          ["Industrial Freezer, Tier II","$30,000","$90,000","Holds 6 trays"],
          ["Industrial Freezer, Tier III","$100,000","$250,000","Holds 8 trays"],
          ["Lab Table","$10,000","$15,000","Crushes crystals into powder. Optional."],
          ["Industrial Engine","$10,000","$20,000","Reactor: slightly better rarity odds"],
          ["Industrial Thermometer","$50,000","$120,000","Reactor: noticeably better rarity odds"],
          ["Chemical Converter","$150,000","$300,000","Reactor: much better rarity odds"],
          ["Improved Evaporator","—","$100,000","Freezer: about 11.7% faster"],
          ["Quality Refrigerant","—","$250,000","Freezer: about 13% faster. Stacks."],
        ],
        note: "Full Tier I startup is $390,000 with the Lab Table, $365,000 without. Reagents are used up every cook." },
    ] },
  { id: "crates", label: "Crates", color: "#ff914d",
    tiles: [["Net per hour","$50,000","Premium Cargo"],["Workbench","$40,000","$20,000 research + $20,000 buy"],["Raw cargo sale","$10,000","same as you paid"]],
    tables: [
      { title: "Contraband Workbench",
        head: ["Deal","You pay","You sell for","Net","Repack time","Net per hour"],
        rows: [
          ["Premium Cargo repack","$10,000","$35,000","$25,000","30 min","$50,000"],
          ["Rarity Cargo repack","$10,000","$40,000","$30,000","—","—"],
        ],
        note: "Buy Contraband Cargo, repack it, sell it to the Smuggler. Selling it unpacked earns nothing." },
    ] },
  { id: "notoriety", label: "Notoriety", color: "#ff6fae",
    tiles: [],
    tables: [
      { title: "Sale bonuses by level",
        head: ["Level","Fence bonus","Smuggler bonus","Who starts here"],
        rows: [
          ["1","0%","0%","A party of three"],
          ["2","10%","5%","A party of two"],
          ["3","20%","10%","—"],
          ["4","35%","15%","Solo players"],
          ["5","50%","25%","Top level"],
        ],
        note: "The Fence buys loot, Harvest Bags and powder. The Smuggler buys cargo and crystals. Bonuses add to the base price." },
    ] },
];
