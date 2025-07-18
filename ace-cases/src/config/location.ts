export const PROVINCES = [
  {
    label: "Bagmati",
    value: "bagmati",
    cities: [
      {
        label: "Kathmandu (inside ring road)",
        value: "kathmandu-inside",
        deliveryCharge: 100,

        localLevels: [
          ...Array.from({ length: 32 }, (_, i) => ({
            label: `Ward ${i + 1}`,
            value: `ward-${i + 1}`,
          })),
        ],
      },
      {
        label: "Kathmandu (outside ring road)",
        value: "kathmandu-outside",
        deliveryCharge: 120,

        localLevels: [
          { label: "Kirtipur", value: "kirtipur" },
          { label: "Gokarneshwor", value: "gokarneshwor" },
          { label: "Tokha", value: "tokha" },
          { label: "Budhanilkantha", value: "budhanilkantha" },
          { label: "Tarakeshwar", value: "tarakeshwar" },
          { label: "Chandragiri", value: "chandragiri" },
          { label: "Shankharapur", value: "shankharapur" },
        ],
      },
      {
        label: "Bhaktapur",
        value: "bhaktapur",
        deliveryCharge: 150,
        localLevels: [
          { label: "Bhaktapur Municipality", value: "bhaktapur-municipality" },
          { label: "Madhyapur Thimi", value: "madhyapur-thimi" },
          { label: "Suryabinayak", value: "suryabinayak" },
          { label: "Changunarayan", value: "changunarayan" },
        ],
      },
      {
        label: "Lalitpur",
        value: "lalitpur",
        deliveryCharge: 150,

        localLevels: [
          { label: "Lalitpur Metropolitan", value: "lalitpur-metropolitan" },
          { label: "Godawari", value: "godawari" },
          { label: "Mahalaxmi", value: "mahalaxmi" },
          { label: "Konjyosom", value: "konjyosom" },
          { label: "Bagmati Rural", value: "bagmati-rural" },
          { label: "Mahankal Rural", value: "mahankal-rural" },
        ],
      },
    ],
  },
];

export const deliveryChargeConfig = {
  "kathmandu-inside": 100,
  "kathmandu-outside": 120,
  laltitpur: 150,
  bhaktapur: 150,
};
