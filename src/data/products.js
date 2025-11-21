export const finishColors = [
  {
    name: "Natural",
    color: "#c0a076",
    mapUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/texture/finish.jpg",
    normalMapUrl: null,
  },
  {
    name: "Weathered",
    color: "#b2a59c",
    mapUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/texture/finish.jpg",
    normalMapUrl: null,
  },
];

export const cushionColors = [
  {
    name: "green",
    color: "#83a6a0",
    mapUrl: null,
    normalMapUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/texture/normal.jpg",
  },
  {
    name: "blue",
    color: "#437282",
    mapUrl: null,
    normalMapUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/texture/normal.jpg",
  },
  {
    name: "grey",
    color: "#59555b",
    mapUrl: null,
    normalMapUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/texture/normal.jpg",
  },
  {
    name: "black",
    color: "#222222",
    mapUrl: null,
    normalMapUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/texture/normal.jpg",
  },
  {
    name: "white",
    color: "#ececec",
    mapUrl: null,
    normalMapUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/texture/normal.jpg",
  },
];

export const environments = [
  {
    name: "Indoor-night-hall",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/indoor/school_hall_4k.hdr",
  },
  {
    name: "Indoor-night-studio",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/indoor/christmas_photo_studio_04_4k.hdr",
  },
  {
    name: "Indoor-night-Fireplace",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/night/fireplace_4k.hdr",
  },
  {
    name: "Indoor-day-studio",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/indoor/blue_photo_studio_4k.hdr",
  },
  {
    name: "Indoor-day-studio2",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/studio/studio_small_09_4k.hdr",
  },
  {
    name: "Indoor-day-bedroom",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/indoor/lythwood_room_4k.hdr",
  },
  {
    name: "Indoor-day-room",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/indoor/unfinished_office_4k.hdr",
  },
  {
    name: "Outdoor-day-Park",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/outdoor/charolettenbrunn_park_4k.hdr",
  },
  {
    name: "Outdoor-day-Sunrise",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/sunrise-sunset/klippad_sunrise_2_4k.hdr",
  },
  {
    name: "Outdoor-day-Sunset",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/sunrise-sunset/rogland_sunset_4k.hdr",
  },
  {
    name: "Outdoor-day-Overcast",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/outdoor/pond_bridge_night_4k.hdr",
  },
  {
    name: "Outdoor-day-Sky",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/sunrise-sunset/industrial_sunset_02_puresky_4k.hdr",
  },
  {
    name: "Outdoor-night-rathaus",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/outdoor/rathaus_4k.hdr",
  },
  {
    name: "Semi In/Out-day-Urban",
    url: "https://storage.googleapis.com/pimassest1/3dconfigurator/public/hdri/urban/boma_4k.hdr",
  },
];

export const products = [
  {
    id: "vento-dining-chair",
    name: "Vento Dining Chair",
    modelUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC/VENTO-DC.gltf",
    meshMapping: {
      finish: [{ name: "object7" }],
      cushion: [
        { name: "cushion1", rotation: [1.6, 0, 0], position: [0, 0.08, 0.025] },
      ],
    },
    customizationOptions: [
      {
        name: "Finish color",
        property: "finish",
        options: finishColors,
      },
      {
        name: "Cushion color",
        property: "cushion",
        options: cushionColors,
      },
    ],
  },
  {
    id: "brie-sectional",
    name: "Brie Sectional",
    modelUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/BRIE-SEC-01/BRIE-SEC-01.gltf",
    meshMapping: {
      finish: [
        {
          name: "BRIE_Sec5_Finish",
          rotation: [2, 2, 2],
          position: [-0.265, -0.37, 0.29],
        },
        {
          name: "BRIE_Sec5_Shoes",
          rotation: [1.6, -0.02, 1.6], //x,z,y
          position: [-0.02, -0.5, 1], //..,x,..
        },
      ],
      cushion: [
        {
          name: "BRIE_Sec5_Cushion",
          position: [0, 0, 1.16],
          scale: [1, -1, -1],
        },
      ],
    },
    customizationOptions: [
      {
        name: "Finish color",
        property: "finish",
        options: finishColors,
      },
      {
        name: "Cushion color",
        property: "cushion",
        options: cushionColors,
      },
    ],
  },
  {
    id: "artisan-dining-chair",
    name: "Artisan Dining Chair",
    modelUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/ART-DC/ARTISAN_Dining%20Chair.gltf",
    meshMapping: {
      pillow: [{ name: "KARA_Dining_Chair_Pillow" }],
      rope: [{ name: "KARA_Dining_Chair_Rope" }],
      wood: [{ name: "KARA_Dining_Chair_Teak" }],
      feet: [{ name: "KARA_Dining_Chair_Shoes" }],
    },
    customizationOptions: [
      {
        name: "Pillow Color",
        property: "pillow",
        options: cushionColors.map((c) => ({
          ...c,
          normalMapUrl:
            "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/ART-DC/textures/Image_3.jpg",
        })),
      },
      {
        name: "Rope",
        property: "rope",
        options: [
          {
            name: "Light Rope",
            color: "#d1c9b8",
            mapUrl:
              "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/ART-DC/textures/Image_1.png",
            normalMapUrl:
              "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/ART-DC/textures/Image_0.jpg",
          },
          {
            name: "Dark Rope",
            color: "#5f584e",
            mapUrl:
              "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/ART-DC/textures/Image_1.png",
            normalMapUrl:
              "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/ART-DC/textures/Image_0.jpg",
          },
        ],
      },
      {
        name: "Wood Finish",
        property: "wood",
        options: finishColors.map((f) => ({
          ...f,
          mapUrl:
            "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/ART-DC/textures/Image_2.jpg",
        })),
      },
      {
        name: "Feet",
        property: "feet",
        options: [
          { name: "Black", color: "#222222", mapUrl: null, normalMapUrl: null },
          { name: "Bronze", color: "#5c4939", mapUrl: null, normalMapUrl: null },
        ],
      },
    ],
  },
  {
    id: "vento-dining-chair-alu",
    name: "Vento Dining Chair (Aluminum)",
    modelUrl:
      "https://storage.googleapis.com/pimassest1/3dconfigurator/public/models/VENTO-DC-ALU/vento%20dc%20alu.gltf",
    meshMapping: {
      cushion: [{ name: "cushion" }],
      frame: [{ name: "Object121" }],
      feet: [{ name: "Object132" }],
    },
    customizationOptions: [
      {
        name: "Cushion Color",
        property: "cushion",
        options: cushionColors,
      },
      {
        name: "Frame Color",
        property: "frame",
        options: [
          { name: "Black Aluminum", color: "#222222" },
          { name: "White Aluminum", color: "#f0f0f0" },
          { name: "Red", color: "#410404" },
        ],
      },
      {
        name: "Feet",
        property: "feet",
        options: [
          { name: "Black", color: "#222222" },
          { name: "Bronze", color: "#5c4939" },
        ],
      },
    ],
  },
];