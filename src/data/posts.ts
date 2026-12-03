export interface PostSection {
  heading: string;
  paragraphs: string[];
}

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  readMinutes: number;
  imageSlot: string;
  sections: PostSection[];
}

/** Short, region-grounded articles. Facts trace back to src/data/*.json. */
export const POSTS: Post[] = [
  {
    slug: "summer-plant-care-jhansi",
    title: "Summer plant care in Jhansi: surviving 47°C",
    excerpt:
      "Morning-only watering, loo-wind protection, and which plants to leave alone until October.",
    readMinutes: 4,
    imageSlot: "blog_summer",
    sections: [
      {
        heading: "The problem is dry heat, not just heat",
        paragraphs: [
          "Bundelkhand summers run 42–47°C with hot, dry loo winds and very low indoor humidity. A watering schedule copied from a temperate-climate blog will either cook roots in wet, hot soil or leave the plant parched by noon.",
          "Our seasonal rule is simple: check soil moisture daily with a finger test two inches deep, then water early morning only — a deep soak with full drainage. Midday watering is banned: it shocks roots and most of it evaporates before the plant can use it.",
        ],
      },
      {
        heading: "Move pots back from west-facing glass",
        paragraphs: [
          "Afternoon sun through a west window is the single most common cause of scorched leaves here. Pull rubber plants, crotons and ferns one to two metres inside, or give them bright shade instead.",
          "Mulch the topsoil with cocopeat or dry leaves, and mist humidity-sensitive plants like syngonium in the morning only. Misting after 10am in loo heat does more harm than good.",
        ],
      },
      {
        heading: "Do not repot or feed in May",
        paragraphs: [
          "Two bans matter more than any product: no repotting in May (roots cannot recover in this heat) and no heavy fertilising (salt burn in already-stressed soil). Wait for October — the best repotting window of the year.",
          "If a plant is failing badly in peak summer, that is a job for a gardener on site, not a stronger fertiliser. Our Mali On Door visit starts from ₹199.",
        ],
      },
    ],
  },
  {
    slug: "monsoon-overwatering-indoor-plants",
    title: "Why indoor plants die in monsoon (and how to stop it)",
    excerpt:
      "Drainage checks, saucer discipline, and the jade-plant rescue protocol.",
    readMinutes: 4,
    imageSlot: "blog_monsoon",
    sections: [
      {
        heading: "More rain does not mean more water in the pot",
        paragraphs: [
          "Jhansi gets most of its 800–900mm of annual rain between July and September. Humid air slows evaporation from potting soil, so the same watering routine that was right in May suddenly keeps roots permanently wet.",
          "Cut watering sharply: only when the topsoil is dry two or more inches down. Empty saucers within 30 minutes, raise pots on feet so drainage holes are clear, and hold fertiliser until growth resumes.",
        ],
      },
      {
        heading: "Jade is the plant we lose most often",
        paragraphs: [
          "Jade loves our dry heat but rots fast in monsoon, especially in the heavy garden soil many nursery pots arrive in. Keep it under cover, water rarely, and repot into a sandy or cactus mix only after the monsoon (October is ideal).",
          "If leaves go soft and translucent rather than firm, stop watering immediately and check the drainage holes. Root rot at this stage is usually irreversible, which is why prevention beats rescue.",
        ],
      },
      {
        heading: "Watch for fungal leaf spot",
        paragraphs: [
          "Humid weeks bring bacterial and fungal leaf spots, particularly on syngonium and ferns. Do not mist during humid spells, wipe leaves so no wet film persists, and remove affected foliage with clean scissors.",
          "Spreading spots across several plants is when to stop DIY: a Mali visit can identify whether it is drainage, airflow or an actual pathogen.",
        ],
      },
    ],
  },
  {
    slug: "hard-water-houseplants-bundelkhand",
    title: "Hard borewell water vs your houseplants",
    excerpt:
      "Brown tips, salt buildup, and the rested-water habit that fixes both.",
    readMinutes: 3,
    imageSlot: "blog_water",
    sections: [
      {
        heading: "Brown tips are usually water, not disease",
        paragraphs: [
          "Hard borewell and municipal water is common across Jhansi. Dissolved salts and fluoride accumulate in potting soil and show up as brown, crispy leaf tips — especially on dracaena, spider plant and lucky bamboo.",
          "Before reaching for a fungicide, change the water: let it stand 24 hours in an open container, then flush the pot with a generous volume once a month to wash salts past the root zone.",
        ],
      },
      {
        heading: "Change lucky-bamboo water weekly in summer",
        paragraphs: [
          "Water-grown lucky bamboo is a special case. In Jhansi heat, stagnant vase water breeds mosquitoes and algae within days. Do a full water change weekly in summer (fortnightly in winter), rinse the roots, and keep the vase out of direct sun.",
        ],
      },
      {
        heading: "A free diagnostic",
        paragraphs: [
          "Not sure whether your plant has salt burn, sun scorch or a real disease? The AI Plant Doctor weighs our hard water, heat and monsoon conditions before it answers, and tells you honestly when a gardener should look at it instead.",
        ],
      },
    ],
  },
];

export function findPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
