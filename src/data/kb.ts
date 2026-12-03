import zone from "./zone.json";
import seasons from "./seasons.json";
import plants from "./plants.json";
import services from "./services.json";
import { IMAGES, imageFor } from "./images";

export type { SiteImage, PhotoCredit } from "./images";
export { IMAGES, PHOTO_CREDITS } from "./images";

export interface Plant {
  id: string;
  names: string[];
  may_rating: number;
  light: string;
  regional_notes: string;
  shop_sku: string | null;
  summer: string;
  monsoon: string;
  winter: string;
  escalate_to_service: boolean;
  escalation_reason?: string;
}

export interface Season {
  name: string;
  months: number[];
  watering: string;
  bans: string[];
  alerts: string[];
  reminders: string[];
}

export interface Service {
  id: string;
  triggers: string[];
  cta: string;
}

export const ZONE = zone as {
  region: string;
  districts: string[];
  default_district: string;
  climate: Record<string, string>;
  note: string;
};

export const SEASONS = (seasons as { seasons: Season[] }).seasons;
export const PLANTS = (plants as { plants: Plant[] }).plants;
export const SERVICES = (services as { services: Service[] }).services;

export const SERVICE_CTA: Record<string, string> = Object.fromEntries(
  SERVICES.map((s) => [s.id, s.cta])
);

export const SERVICE_META: Record<
  string,
  { name: string; tagline: string; price: string; duration: string }
> = {
  landscape_consult: {
    name: "Landscape Design Consultation",
    tagline: "Craft your green sanctuary",
    price: "On inquiry",
    duration: "15 min",
  },
  mali_on_door: {
    name: "Mali On Door",
    tagline: "Door-to-door gardening service",
    price: "from ₹199",
    duration: "30 min",
  },
  plant_on_rent: {
    name: "Plant On Rent",
    tagline: "Lush greenery, maintained — no long-term commitment",
    price: "from ₹1,000/day",
    duration: "1 day+",
  },
  kitchen_garden: {
    name: "Terrace Kitchen Garden Consultation",
    tagline: "Fresh home-grown produce from your terrace",
    price: "On inquiry",
    duration: "1 hr",
  },
};

/** Indicative prices shown until the live catalog is wired in. */
export const PRICE_HINT: Record<string, string> = {
  snake_plant: "₹229",
  jade: "₹169",
  spider_plant: "₹189",
  lucky_bamboo: "₹239",
  money_plant: "₹419",
  syngonium: "₹299",
  dracaena: "₹349",
  rubber_plant: "₹449",
  aglaonema: "₹549",
  boston_fern: "₹349",
  croton: "₹349",
  specialty_statement: "On consultation",
};

const PLANT_IMAGE_SLOT: Record<string, string> = {
  snake_plant: "plant_snake",
  jade: "plant_jade",
  spider_plant: "plant_spider",
  lucky_bamboo: "plant_bamboo",
  money_plant: "plant_money",
  syngonium: "plant_syngonium",
  dracaena: "plant_dracaena",
  rubber_plant: "plant_rubber",
  aglaonema: "plant_aglaonema",
  boston_fern: "plant_fern",
  croton: "plant_croton",
  specialty_statement: "plant_statement",
};

const SERVICE_IMAGE_SLOT: Record<string, string> = {
  landscape_consult: "service_landscape",
  mali_on_door: "service_mali",
  plant_on_rent: "service_rental",
  kitchen_garden: "service_kitchen",
};

export const PLANT_IMAGES: Record<string, (typeof IMAGES)[string]> = Object.fromEntries(
  PLANTS.map((p) => [p.id, imageFor(PLANT_IMAGE_SLOT[p.id] ?? "hero")])
);

export const SERVICE_IMAGES: Record<string, (typeof IMAGES)[string]> = Object.fromEntries(
  SERVICES.map((s) => [s.id, imageFor(SERVICE_IMAGE_SLOT[s.id] ?? "hero")])
);

/** Month number (1-12) → active season. */
export function seasonForMonth(month: number): Season {
  const found = SEASONS.find((s) => s.months.includes(month));
  return found ?? SEASONS[0];
}

export const CONTACT = {
  phone: "+91 7503172761",
  email: "infohappypot@gmail.com",
  address: "Elite Circle, Jhansi, Uttar Pradesh 284003",
};
