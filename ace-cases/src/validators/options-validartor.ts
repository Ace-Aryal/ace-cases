import { PRODUCT_PRICES } from "@/config/products";

export const COLORS = [
  {
    label: "Black",
    value: "black",
    tw: "zinc-900",
  },
  {
    label: "Blue",
    value: "blue",
    tw: "blue-950",
  },
  {
    label: "Rose",
    value: "rose",
    tw: "rose-950",
  },
] as const;

export const MODELS = {
  name: "models",
  options: [
    // 🍏 Flagship iPhone (latest)
    { label: "iPhone 16", value: "iphone16" }, // flagship 2025 :contentReference[oaicite:18]{index=18}
    { label: "iPhone 16e", value: "iphone16e" }, // entry Premium iOS :contentReference[oaicite:17]{index=17}
    { label: "iPhone 16 Plus", value: "iphone16Plus" }, // larger version :contentReference[oaicite:19]{index=19}
    { label: "iPhone 16 Pro", value: "iphone16Pro" }, // premium iteration :contentReference[oaicite:20]{index=20}
    { label: "iPhone 16 Pro Max", value: "iphone16ProMax" }, // top iOS pick :contentReference[oaicite:21]{index=21}
    { label: "iPhone 15", value: "iphone15" }, // still strong seller :contentReference[oaicite:22]{index=22}
    { label: "iPhone 15 Plus", value: "iphone15Plus" }, // larger 15 variant :contentReference[oaicite:23]{index=23}
    { label: "iPhone 15 Pro", value: "iphone15Pro" }, // Pro tier :contentReference[oaicite:24]{index=24}
    { label: "iPhone 15 Pro Max", value: "iphone15ProMax" }, // flagship :contentReference[oaicite:25]{index=25}

    // 📱 Older still-popular iPhones
    { label: "iPhone 14", value: "iphone14" },
    { label: "iPhone 13", value: "iphone13" },
    { label: "iPhone 12", value: "iphone12" },
    { label: "iPhone 11", value: "iphone11" },
    // 🚀 Entry-level (~₨12k–25k)
    { label: "Samsung Galaxy A06", value: "galaxyA06" }, // very common ₨15k–19k :contentReference[oaicite:1]{index=1}
    { label: "Samsung Galaxy M14 (4G)", value: "galaxyM14" }, // ₨20k big-seller :contentReference[oaicite:2]{index=2}
    { label: "Samsung Galaxy M35 5G", value: "galaxyM35" }, // newer mid-budget :contentReference[oaicite:3]{index=3}
    { label: "Samsung Galaxy A15 5G", value: "galaxyA15_5g" }, // ₨28k–33k mid-entry :contentReference[oaicite:4]{index=4}

    // 🔰 Lower mid-range (~₨25k–40k)
    { label: "Samsung Galaxy A16 5G", value: "galaxyA16_5g" }, // ₨29k–35k :contentReference[oaicite:5]{index=5}
    { label: "Samsung Galaxy A26 5G", value: "galaxyA26_5g" }, // released Mar 2025 :contentReference[oaicite:6]{index=6}
    { label: "Samsung Galaxy A35 5G", value: "galaxyA35_5g" }, // midrange staple :contentReference[oaicite:7]{index=7}
    { label: "Samsung Galaxy A56 5G", value: "galaxyA56_5g" }, // new March 2025 midrange :contentReference[oaicite:8]{index=8}

    // 🟦 Mid-range (~₨40k–60k)
    { label: "Samsung Galaxy A54 5G", value: "galaxyA54_5g" }, // popular midrange :contentReference[oaicite:9]{index=9}
    { label: "Samsung Galaxy A36 5G", value: "galaxyA36_5g" }, // upcoming midrange :contentReference[oaicite:10]{index=10}

    // 🌟 Flagship Samsung (~₨105k+)
    { label: "Samsung Galaxy S25", value: "galaxyS25" }, // flagship announced Jan ‘25 :contentReference[oaicite:11]{index=11}
    { label: "Samsung Galaxy S25+", value: "galaxyS25Plus" }, // mid-flagship :contentReference[oaicite:12]{index=12}
    { label: "Samsung Galaxy S25 Ultra", value: "galaxyS25Ultra" }, // top premium :contentReference[oaicite:13]{index=13}
    { label: "Samsung Galaxy S25 Edge", value: "galaxyS25Edge" }, // ultra-slim flagship :contentReference[oaicite:14]{index=14}
    { label: "Samsung Galaxy Z Fold 6", value: "galaxyZFold6" }, // foldable :contentReference[oaicite:15]{index=15}
    { label: "Samsung Galaxy Z Flip 6", value: "galaxyZFlip6" }, // foldable compact :contentReference[oaicite:16]{index=16}
  ],
};

export const MATERIALS = {
  name: "material",
  options: [
    {
      label: "Thermoplastic",
      value: "thermoplastic",
      description: undefined,
      price: PRODUCT_PRICES.material.thermoplastic,
    },

    {
      label: "Polycarbonate",
      value: "polycarbonate",
      description: "scratch-resistant coating",
      price: PRODUCT_PRICES.material.polycarbonate,
    },
    {
      label: "Silicone Edges Polycarbonate",
      value: "silicone",
      description: "scratch-resistant coating",
      price: PRODUCT_PRICES.material.silicone,
    },
  ],
} as const;
export const FINISHES = {
  name: "finish",
  options: [
    {
      label: "Smooth finish",
      value: "smooth",
      description: undefined,
      price: PRODUCT_PRICES.finished.smooth,
    },

    {
      label: "Textured",
      value: "textured",
      description: "Soft grippy texture",
      price: PRODUCT_PRICES.finished.textured,
    },
  ],
} as const;
