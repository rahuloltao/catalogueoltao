// =====================================================================
// OLTAO PRODUCT CATALOGUE — DATA FILE
// =====================================================================
// This is the ONLY file you need to edit to add, remove, or update
// products or categories. The website (index.html) reads this file
// automatically and rebuilds the catalogue — no HTML editing needed.
//
// HOW TO ADD A NEW PRODUCT:
//   1. Drop the product photo into the /images folder (jpg or png).
//   2. Copy one of the objects below and paste it into the right
//      category array (or create a new category array + add its
//      name to CATEGORY_ORDER).
//   3. Fill in name, size, image filename, and specs. Save the file.
//   4. Refresh index.html in the browser — the new product appears.
//
// HOW TO ADD A NEW CATEGORY:
//   1. Add the category name (exact spelling) to CATEGORY_ORDER below.
//   2. Add products with that same "category" value anywhere in
//      PRODUCTS array.
// =====================================================================

const CATEGORY_ORDER = [
  "Chandelier Fans",
  "Wall Fan",
  "Luxury Fans",
  "Hugger Fans",
  "Bladeless Fans",
  "Pedestal Fans",
  "Socket Fans"
];

const PRODUCTS = [
  {
    id: 1,
    name: "Amora",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/001-amora.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 2,
    name: "Auric",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/002-auric.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 3,
    name: "Crown",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/003-crown.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 4,
    name: "Ember",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/004-ember.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 5,
    name: "Freya",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/005-freya.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 6,
    name: "Goldfinch",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/006-goldfinch.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 7,
    name: "Grace",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/007-grace.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 8,
    name: "Gracy",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/008-gracy.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 9,
    name: "Kingbird Black",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/009-kingbird-black.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 10,
    name: "Kingbird Gold",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/010-kingbird-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 11,
    name: "Mighty",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/011-mighty.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 12,
    name: "Picola Gold",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/012-picola-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 13,
    name: "PICOLA GOLD",
    size: "52\"",
    category: "Chandelier Fans",
    image: "images/013-picola-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "52 inch",
      "Blade Material": "PC Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 14,
    name: "Picola Silver",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/014-picola-silver.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Luxury Matt Silver",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 15,
    name: "Stella",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/015-stella.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 16,
    name: "Tiara Gold",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/016-tiara-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 17,
    name: "Tiara Silver",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/017-tiara-silver.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Luxury Matt Silver",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 18,
    name: "Aurous",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/018-aurous.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Transparent Metallic",
      "Blade Sweep Size": "42 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 19,
    name: "Castor",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/019-castor.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "White",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "48W Multicolour Dimmable LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 20,
    name: "Divine",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/020-divine.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Powder Coated Black",
      "Blade Sweep Size": "42 Inch",
      "Blade Material": "ABS Blade",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour Dimmable LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 21,
    name: "Eira Gold",
    size: "48\"",
    category: "Chandelier Fans",
    image: "images/021-eira-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Gold",
      "Blade Sweep Size": "48 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 22,
    name: "Eira Silver",
    size: "48\"",
    category: "Chandelier Fans",
    image: "images/022-eira-silver.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Silver",
      "Blade Sweep Size": "48 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 23,
    name: "Gloria",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/023-gloria.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Electroplated Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 24,
    name: "Orin Black",
    size: "48\"",
    category: "Chandelier Fans",
    image: "images/024-orin-black.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "48 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 25,
    name: "Orin Gold",
    size: "48\"",
    category: "Chandelier Fans",
    image: "images/025-orin-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Gold",
      "Blade Sweep Size": "48 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 26,
    name: "Daisy",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/026-daisy.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "38 W",
      "Colour": "Transparent Metallic",
      "Blade Sweep Size": "42 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / Mobile App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 27,
    name: "Lily Gold",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/027-lily-gold.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Gold",
      "Blade Sweep Size": "42 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 28,
    name: "Lily Silver",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/028-lily-silver.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Silver",
      "Blade Sweep Size": "42 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 29,
    name: "Susan",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/029-susan.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "28 W",
      "Colour": "Brown Metallic",
      "Blade Sweep Size": "42 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / Mobile App",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 30,
    name: "Enigma Black",
    size: "52\"",
    category: "Chandelier Fans",
    image: "images/030-enigma-black.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Dual Tone Dark Wood/ Matt Black",
      "Blade Sweep Size": "52 inch",
      "Blade Material": "Five Plywood Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W diammble LED with AL profile",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 31,
    name: "Enigma Silver",
    size: "52\"",
    category: "Chandelier Fans",
    image: "images/031-enigma-silver.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Dual Tone Light Wood/ Matt Silver",
      "Blade Sweep Size": "52 inch",
      "Blade Material": "Five Plywood Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W diammble LED with AL profile",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 32,
    name: "Kingbird",
    size: "56\"",
    category: "Chandelier Fans",
    image: "images/032-kingbird.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "56 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 33,
    name: "Tiffany",
    size: "52\"",
    category: "Chandelier Fans",
    image: "images/033-tiffany.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Dark wood/Black (Dual)",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Wooden Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "Y",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 34,
    name: "Opus",
    size: "48\"",
    category: "Chandelier Fans",
    image: "images/034-opus.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Dark wood/Black (Dual)",
      "Blade Sweep Size": "48 Inch",
      "Blade Material": "Wooden Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "Y",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 35,
    name: "Skyler Brown",
    size: "26\"",
    category: "Chandelier Fans",
    image: "images/035-skyler-brown.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Matt Brown",
      "Blade Sweep Size": "26 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "76W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 36,
    name: "Skyler Gold",
    size: "26\"",
    category: "Chandelier Fans",
    image: "images/036-skyler-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "France Gold",
      "Blade Sweep Size": "26 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "76W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 37,
    name: "Skyler Rose Gold",
    size: "26\"",
    category: "Chandelier Fans",
    image: "images/037-skyler-rose-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "SK Rose Gold",
      "Blade Sweep Size": "26 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "76W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 38,
    name: "Enigma Black",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/038-enigma-black.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Matt Black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "70W diammble LED with AL",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 39,
    name: "Enigma Gold",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/039-enigma-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Luxury black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "70W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 40,
    name: "Enigma White",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/040-enigma-white.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Matt White",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "70W diammble LED with AL profile",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 41,
    name: "Halo Black",
    size: "20\"",
    category: "Chandelier Fans",
    image: "images/041-halo-black.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Rated Power": "80 W",
      "Colour": "Black",
      "Blade Sweep Size": "20 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Oscillation": "Continuous 360\u00b0 oscillation using",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 42,
    name: "Halo White",
    size: "20\"",
    category: "Chandelier Fans",
    image: "images/042-halo-white.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Rated Power": "80 W",
      "Colour": "White",
      "Blade Sweep Size": "20 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Oscillation": "Continuous 360\u00b0 oscillation using",
      "Control": "Remote",
      "Light Source": "48W LED (Warm/Cool/Natural)",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 43,
    name: "Zora",
    size: "52\"",
    category: "Chandelier Fans",
    image: "images/043-zora.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "White",
      "Blade Sweep Size": "52 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 44,
    name: "Zyro Aura Black",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/044-zyro-aura-black.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option with RGB",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 45,
    name: "Zyro Aura White",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/045-zyro-aura-white.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option with RGB",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 46,
    name: "Zyro Black",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/046-zyro-black.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Black",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 47,
    name: "Zyro Gold",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/047-zyro-gold.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "Gold",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 48,
    name: "Zyro White",
    size: "42\"",
    category: "Chandelier Fans",
    image: "images/048-zyro-white.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "35 W",
      "Colour": "White",
      "Blade Sweep Size": "42 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 49,
    name: "Clover Dark",
    size: "52\"",
    category: "Wall Fan",
    image: "images/049-clover-dark.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Dark Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Wooden",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A                           Also available as a",
      "Reversible Rotation": "Y                                 ceiling fan"
    }
  },
  {
    id: 50,
    name: "Clover Light",
    size: "52\"",
    category: "Wall Fan",
    image: "images/050-clover-light.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Light Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Wooden",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A                           Also available as a",
      "Reversible Rotation": "Y                                 ceiling fan"
    }
  },
  {
    id: 52,
    name: "Finn Dark",
    size: "34\"",
    category: "Wall Fan",
    image: "images/052-finn-dark.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Dark Wooden",
      "Blade Sweep Size": "34 Inch",
      "Blade Material": "Wooden",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 51,
    name: "Finn Light",
    size: "34\"",
    category: "Wall Fan",
    image: "images/051-finn-light.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Light Wooden",
      "Blade Sweep Size": "34 Inch",
      "Blade Material": "Wooden",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 53,
    name: "Nova Black",
    size: "16\"",
    category: "Wall Fan",
    image: "images/053-nova-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "Black",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "Wooden",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y",
      "Memory Function": "Y                             Also available as a"
    }
  },
  {
    id: 54,
    name: "Nova Black Caged",
    size: "16\"",
    category: "Wall Fan",
    image: "images/054-nova-black-caged.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "Black",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y",
      "Memory Function": "Y                             Also available as a"
    }
  },
  {
    id: 55,
    name: "Nova Bronze Caged",
    size: "16\"",
    category: "Wall Fan",
    image: "images/055-nova-bronze-caged.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "Bronze",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 56,
    name: "Nova Gold",
    size: "16\"",
    category: "Wall Fan",
    image: "images/056-nova-gold.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "Gold",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y                             Also available as a",
      "Memory Function": "Y                                 ceiling fan"
    }
  },
  {
    id: 57,
    name: "Nova Silver",
    size: "16\"",
    category: "Wall Fan",
    image: "images/057-nova-silver.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "Metallic Silver",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 58,
    name: "Nova Silver",
    size: "16\"",
    category: "Wall Fan",
    image: "images/058-nova-silver.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "Silver",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "Wooden",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 59,
    name: "Nova White",
    size: "16\"",
    category: "Wall Fan",
    image: "images/059-nova-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "White",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y                             Also available as a",
      "Memory Function": "Y                                 ceiling fan"
    }
  },
  {
    id: 60,
    name: "Nova White",
    size: "16\"",
    category: "Wall Fan",
    image: "images/060-nova-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "26W",
      "Colour": "White",
      "Blade Sweep Size": "16 Inch",
      "Blade Material": "Wooden",
      "Number of Speed Settings": "5",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y                             Also available as a",
      "Memory Function": "Y                                 ceiling fan"
    }
  },
  {
    id: 61,
    name: "Acorn",
    size: "60\"",
    category: "Luxury Fans",
    image: "images/061-acorn.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "60 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 62,
    name: "Akasa Dark",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/062-akasa-dark.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Dark(Wooden)",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Natural Wood Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 63,
    name: "Akasa Light",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/063-akasa-light.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Light Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Natural Wood Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 64,
    name: "Albatross Black",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/064-albatross-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Piano Black",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 65,
    name: "Albatross White",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/065-albatross-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Piano White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 66,
    name: "Albatross Wood",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/066-albatross-wood.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 67,
    name: "Bronko",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/067-bronko.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 68,
    name: "Cypher",
    size: "44\"",
    category: "Luxury Fans",
    image: "images/068-cypher.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Piano Black",
      "Blade Sweep Size": "44 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 69,
    name: "Falcon",
    size: "44\"",
    category: "Luxury Fans",
    image: "images/069-falcon.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "44 Inch",
      "Blade Material": "PC Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 70,
    name: "Falcon",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/070-falcon.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "PC Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 71,
    name: "Flamingo",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/071-flamingo.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Natural Wodden Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "Y",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 72,
    name: "Hamlock",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/072-hamlock.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Wooden Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / APP",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 73,
    name: "Harper Beige",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/073-harper-beige.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Beige",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Dual Texture ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote Control",
      "Light Source": "N/A                            Side A    Side B",
      "Reversible Rotation": "Y                              WICKER    PALM"
    }
  },
  {
    id: 74,
    name: "Harper Coffee",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/074-harper-coffee.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Coffee",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Dual Texture ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote Control",
      "Light Source": "N/A                            Side A    Side B",
      "Reversible Rotation": "Y                              WICKER    PALM"
    }
  },
  {
    id: 75,
    name: "Harper Coffee With Light",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/075-harper-coffee-with-light.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Coffee",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote Control",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 76,
    name: "Iroko Black",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/076-iroko-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Black",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 77,
    name: "Iroko Jumbo",
    size: "62\"",
    category: "Luxury Fans",
    image: "images/077-iroko-jumbo.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "62 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 78,
    name: "Iroko White",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/078-iroko-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 79,
    name: "Iroko Wood",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/079-iroko-wood.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 80,
    name: "Jude",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/080-jude.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Wooden Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 81,
    name: "Kuro",
    size: "54\"",
    category: "Luxury Fans",
    image: "images/081-kuro.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Matt Black",
      "Blade Sweep Size": "54 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 82,
    name: "Luna White",
    size: "22\"",
    category: "Luxury Fans",
    image: "images/082-luna-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "22 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "18W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 83,
    name: "Luna Yellow",
    size: "22\"",
    category: "Luxury Fans",
    image: "images/083-luna-yellow.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Yellow",
      "Blade Sweep Size": "22 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "DC Remote With LED",
      "Light Source": "18W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 84,
    name: "Magnus Black",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/084-magnus-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Black",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / Switch",
      "Light Source": "N/A",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 85,
    name: "Magnus Bronze",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/085-magnus-bronze.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Nickle",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / Switch",
      "Light Source": "N/A",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 86,
    name: "Marigold",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/086-marigold.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 87,
    name: "Mason",
    size: "60\"",
    category: "Luxury Fans",
    image: "images/087-mason.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden Texture",
      "Blade Sweep Size": "60 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 88,
    name: "Orbit Twin Fan",
    size: "2 x 16\"",
    category: "Luxury Fans",
    image: "images/088-orbit-twin-fan.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Gold",
      "Blade Sweep Size": "2 x 16 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 89,
    name: "Orrery Twin Fan",
    size: "2 x 16\"",
    category: "Luxury Fans",
    image: "images/089-orrery-twin-fan.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Gold",
      "Blade Sweep Size": "2 x 16 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 90,
    name: "Phantom",
    size: "48\"",
    category: "Luxury Fans",
    image: "images/090-phantom.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Matte White",
      "Blade Sweep Size": "48 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote/APP",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 91,
    name: "Phoebe Black",
    size: "44\"",
    category: "Luxury Fans",
    image: "images/091-phoebe-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Matt Black",
      "Blade Sweep Size": "44 Inch",
      "Blade Material": "PC Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote/APP",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 92,
    name: "Phoebe White",
    size: "44\"",
    category: "Luxury Fans",
    image: "images/092-phoebe-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Matt White",
      "Blade Sweep Size": "44 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote/APP",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 93,
    name: "Pine",
    size: "50\"",
    category: "Luxury Fans",
    image: "images/093-pine.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Light Wooden",
      "Blade Sweep Size": "50 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote/APP",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 94,
    name: "Piper",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/094-piper.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 95,
    name: "Poddle",
    size: "26\"",
    category: "Luxury Fans",
    image: "images/095-poddle.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "26 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "DC Remote With LED",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 96,
    name: "Roger Black",
    size: "60\"",
    category: "Luxury Fans",
    image: "images/096-roger-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Black",
      "Blade Sweep Size": "60 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 97,
    name: "Roger Gold",
    size: "60\"",
    category: "Luxury Fans",
    image: "images/097-roger-gold.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Gold",
      "Blade Sweep Size": "60 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 98,
    name: "Rupelo",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/098-rupelo.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Transparent",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 99,
    name: "Sheeny",
    size: "52\"",
    category: "Luxury Fans",
    image: "images/099-sheeny.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Dark Golden",
      "Blade Sweep Size": "50 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / APP",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 100,
    name: "Simple Black",
    size: "56\"",
    category: "Luxury Fans",
    image: "images/100-simple-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Dark Wooden",
      "Blade Sweep Size": "56 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / Switch",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 101,
    name: "Simple White",
    size: "56\"",
    category: "Luxury Fans",
    image: "images/101-simple-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Light Wooden",
      "Blade Sweep Size": "56 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / Switch",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y",
      "Memory Function": "Y"
    }
  },
  {
    id: 102,
    name: "Theo",
    size: "36\"",
    category: "Luxury Fans",
    image: "images/102-theo.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Silver",
      "Blade Sweep Size": "36 Inch",
      "Blade Material": "PC Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 103,
    name: "Theo 2 (Flush)",
    size: "26\"",
    category: "Luxury Fans",
    image: "images/103-theo-2-flush.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Silver",
      "Blade Sweep Size": "26 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "DC Remote With LED",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 104,
    name: "Theo 2 (Rod)",
    size: "26\"",
    category: "Luxury Fans",
    image: "images/104-theo-2-rod.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Silver",
      "Blade Sweep Size": "26 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "DC Remote With LED",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 105,
    name: "Tringo",
    size: "36\"",
    category: "Luxury Fans",
    image: "images/105-tringo.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Multicolour",
      "Blade Sweep Size": "36 Inch",
      "Blade Material": "PC Blades",
      "Number of Speed Settings": "6",
      "Control": "LCD Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 106,
    name: "Akasa Dark Flush Mount",
    size: "52\"",
    category: "Hugger Fans",
    image: "images/106-akasa-dark-flush-mount.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "Natural Wood Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 107,
    name: "Fortis Black",
    size: "48\"",
    category: "Hugger Fans",
    image: "images/107-fortis-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Black & Brown",
      "Blade Sweep Size": "48 Inches",
      "Blade Material": "Natural Wooden Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / APP",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 108,
    name: "Fortis White",
    size: "48\"",
    category: "Hugger Fans",
    image: "images/108-fortis-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Silver & Beige",
      "Blade Sweep Size": "48 Inches",
      "Blade Material": "Natural Wooden Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / APP",
      "Light Source": "48W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 109,
    name: "Jerry 52\"",
    size: "",
    category: "Hugger Fans",
    image: "images/109-jerry-52.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Silver & Beige",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 110,
    name: "TheoDora White",
    size: "52\"",
    category: "Hugger Fans",
    image: "images/110-theodora-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 111,
    name: "TheoDora Wooden Texture",
    size: "52\"",
    category: "Hugger Fans",
    image: "images/111-theodora-wooden-texture.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Wooden Texture",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 112,
    name: "Titan Black",
    size: "52\"",
    category: "Hugger Fans",
    image: "images/112-titan-black.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "Black",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 113,
    name: "Titan White",
    size: "52\"",
    category: "Hugger Fans",
    image: "images/113-titan-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "N/A",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 114,
    name: "Trillium White",
    size: "52\"",
    category: "Hugger Fans",
    image: "images/114-trillium-white.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Blade Sweep Size": "52 Inch",
      "Blade Material": "ABS Blades",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "24W Multicolour LED Option",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 115,
    name: "Champ Table/Wall",
    size: "",
    category: "Bladeless Fans",
    image: "images/115-champ-table-wall.jpg",
    specs: {
      "Motor": "Full copper BLDC Motor",
      "Motor Power": "26 W",
      "Colour": "White and Silver",
      "Size": "14 inch",
      "Blade Material": "ABS",
      "Number of Speed Settings": "9",
      "Control": "Remote/Alexa/Googleassistant",
      "Light Source": "N/A",
      "Reversible Rotation": "N/A"
    }
  },
  {
    id: 116,
    name: "Nimbus",
    size: "",
    category: "Bladeless Fans",
    image: "images/116-nimbus.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Size": "37\" * 9\"",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 117,
    name: "Nirvana",
    size: "",
    category: "Bladeless Fans",
    image: "images/117-nirvana.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-25W",
      "Colour": "White",
      "Size": "43\" * 27\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 118,
    name: "Nirvana",
    size: "17",
    category: "Bladeless Fans",
    image: "images/118-nirvana.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-25W",
      "Colour": "White",
      "Size": "43\" * 27\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 119,
    name: "Nirvana",
    size: "37",
    category: "Bladeless Fans",
    image: "images/119-nirvana.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-25W",
      "Colour": "White",
      "Size": "43\" * 27\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 120,
    name: "Nirvana",
    size: "63",
    category: "Bladeless Fans",
    image: "images/120-nirvana.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-25W",
      "Colour": "White",
      "Size": "43\" * 27\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 121,
    name: "Nirvana",
    size: "67",
    category: "Bladeless Fans",
    image: "images/121-nirvana.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-25W",
      "Colour": "White",
      "Size": "43\" * 27\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 122,
    name: "Nirvana Compact",
    size: "",
    category: "Bladeless Fans",
    image: "images/122-nirvana-compact.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-25W",
      "Colour": "White",
      "Size": "43\" * 27\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 123,
    name: "Tornado",
    size: "",
    category: "Bladeless Fans",
    image: "images/123-tornado.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-35W",
      "Colour": "White",
      "Size": "20\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 124,
    name: "Twilight",
    size: "",
    category: "Bladeless Fans",
    image: "images/124-twilight.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "2-25W",
      "Colour": "White",
      "Size": "20\" * 20\"",
      "Number of Speed Settings": "6",
      "Control": "Remote / App",
      "Light Source": "LED",
      "Reversible Rotation": "Y"
    }
  },
  {
    id: 125,
    name: "Bora",
    size: "",
    category: "Pedestal Fans",
    image: "images/125-bora.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "15-22W",
      "Colour": "White",
      "Number of Speed Settings": "3",
      "Control": "Remote / Touch",
      "Light Source": "N/A",
      "Oscillation": "Y"
    }
  },
  {
    id: 126,
    name: "Space",
    size: "",
    category: "Pedestal Fans",
    image: "images/126-space.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Motor Power": "15-21W",
      "Colour": "White & Black",
      "Number of Speed Settings": "12",
      "Control": "Remote / Touch",
      "Light Source": "LED",
      "Oscillation": "Y"
    }
  },
  {
    id: 127,
    name: "Noa",
    size: "",
    category: "Socket Fans",
    image: "images/127-noa.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Colour": "White",
      "Number of Speed Settings": "12",
      "Control": "Remote",
      "Light Source": "LED",
      "Oscillation": "N/A"
    }
  },
  {
    id: 128,
    name: "Quad",
    size: "",
    category: "Socket Fans",
    image: "images/128-quad.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Colour": "White",
      "Number of Speed Settings": "12",
      "Control": "Remote",
      "Light Source": "LED",
      "Oscillation": "N/A"
    }
  },
  {
    id: 129,
    name: "Rattan",
    size: "",
    category: "Socket Fans",
    image: "images/129-rattan.jpg",
    specs: {
      "Motor": "Pure copper BLDC Motor",
      "Colour": "Light Brown",
      "Number of Speed Settings": "6",
      "Control": "Remote",
      "Light Source": "E-27 LED Bulb",
      "Oscillation": "N/A"
    }
  },
];
