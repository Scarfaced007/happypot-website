import { PLANTS, SEASONS, SERVICE_CTA, seasonForMonth } from "@/data/kb";
import type { Plant } from "@/data/kb";

function findPlant(q: string): Plant | null {
  const lower = q.toLowerCase();
  // multi-word names first
  const sorted = [...PLANTS].sort(
    (a, b) => b.names[0].length - a.names[0].length
  );
  for (const p of sorted) {
    if (p.names.some((n) => lower.includes(n))) return p;
  }
  // single distinctive tokens
  for (const p of sorted) {
    const tokens = p.names.flatMap((n) => n.split(" "));
    if (tokens.some((t) => t.length > 4 && lower.includes(t))) return p;
  }
  return null;
}

function seasonAdvice(p: Plant, month: number): string {
  const season = seasonForMonth(month);
  if (season.name === "summer") return p.summer;
  if (season.name === "monsoon") return p.monsoon;
  if (season.name === "winter") return p.winter;
  return `Post-monsoon is ideal for ${p.names[0]}: best repotting window of the year. Resume light fertilizing.`;
}

function escalate(p: Plant): string {
  if (!p.escalate_to_service) return "";
  const reason = p.escalation_reason ?? "This one does better with expert hands.";
  return `\n\n⚠️ Honest note: ${reason}\n→ ${SERVICE_CTA.mali_on_door} or ${SERVICE_CTA.landscape_consult}.`;
}

export function answerQuestion(raw: string, month: number): string {
  const q = raw.toLowerCase().trim();
  if (!q) return "Ask me something about your plants.";
  const season = seasonForMonth(month);
  const seasonLine = `(${season.name[0].toUpperCase() + season.name.slice(1)} rules apply — simulated month ${month})`;

  // Repotting
  if (q.includes("repot")) {
    if (season.bans.some((b) => b.includes("repot"))) {
      const plant = findPlant(q);
      return `Not now. ❌\n\nRepotting in ${season.name} is banned in our zone — roots can't recover in this heat and the plant may collapse. Wait for October, the best repotting window of the year.${plant ? `\n\nFor your ${plant.names[0]} specifically: ${seasonAdvice(plant, month)}` : ""}\n\n${seasonLine}`;
    }
    const plant = findPlant(q);
    if (plant)
      return `Good timing. ✅\n\n${season.name[0].toUpperCase() + season.name.slice(1)} allows repotting. For ${plant.names[0]}: use a well-draining mix, water once after repotting, keep in shade 3–4 days.\n\n${seasonLine}${escalate(plant)}`;
    return `Good timing in ${season.name}. ✅\n\nUse a well-draining mix, one watering after repotting, shade for 3–4 days. Tell me which plant and I'll give exact steps.\n\n${seasonLine}`;
  }

  // Fertilizing
  if (q.includes("fertili") || q.includes("feed") || q.includes("manure")) {
    if (season.bans.some((b) => b.includes("fertiliz"))) {
      return `Hold the fertilizer. ❌\n\n${season.name === "winter" ? "Plants are dormant Dec–Jan — feeding now burns roots with zero growth to show for it. Resume in late February." : "Heavy feeding in peak heat causes salt burn. Wait for milder weather."}\n\n${seasonLine}`;
    }
    return `Light feeding is fine in ${season.name}. ✅\n\nHalf-strength liquid feed or a handful of compost, morning application, never on dry soil.\n\n${seasonLine}`;
  }

  // Watering questions
  if (q.includes("water") || q.includes("how often")) {
    const plant = findPlant(q);
    if (plant)
      return `For ${plant.names[0]} — ${season.name}:\n\n${seasonAdvice(plant, month)}\n\nZone rule: ${season.watering}\n\n${seasonLine}${escalate(plant)}`;
    return `Zone rule for ${season.name}: ${season.watering}\n\nTell me which plant for exact amounts.\n\n${seasonLine}`;
  }

  // Balcony / recommendation
  if (
    q.includes("balcony") ||
    q.includes("survive") ||
    q.includes("recommend") ||
    q.includes("which plant") ||
    q.includes("living room")
  ) {
    if (q.includes("fiddle") || q.includes("calathea") || q.includes("statement")) {
      const sp = PLANTS.find((p) => p.id === "specialty_statement")!;
      return `Careful with that choice. ⚠️\n\n${sp.regional_notes}\n\n→ ${SERVICE_CTA.landscape_consult} before buying — a 15-minute consult saves a dead ₹2,000 plant.\n\n${seasonLine}`;
    }
    if (q.includes("low-light") || q.includes("low light") || q.includes("north") || q.includes("dark")) {
      const ag = PLANTS.find((p) => p.id === "aglaonema")!;
      return `For low light, get an Aglaonema (Chinese Evergreen). ✅\n\n${ag.regional_notes}\n\n${seasonAdvice(ag, month)}\n\n${seasonLine}${escalate(ag)}`;
    }
    const hardy = [...PLANTS]
      .filter((p) => p.may_rating >= 4 && p.shop_sku)
      .map((p) => `• ${p.names[0]} ${"★".repeat(p.may_rating)}`)
      .join("\n");
    return `Hardest picks for a hot Jhansi balcony/summer:\n\n${hardy}\n\nAvoid Boston fern and croton in full May sun — both are ★★ and will scorch.\n\n${seasonLine}`;
  }

  // Symptoms
  if (
    q.includes("brown") ||
    q.includes("yellow") ||
    q.includes("spot") ||
    q.includes("dying") ||
    q.includes("burn") ||
    q.includes("bugs") ||
    q.includes("pest") ||
    q.includes("mealy") ||
    q.includes("crisp") ||
    q.includes("drop") ||
    q.includes("melt")
  ) {
    const plant = findPlant(q);
    const pest = q.includes("bugs") || q.includes("pest") || q.includes("mealy");
    const tipSymptom = /brown|yellow|tip|burn|edge|margin/.test(q);
    const waterQuality =
      plant !== null &&
      tipSymptom &&
      /fluoride|hard-water|hard water|salt/i.test(plant.regional_notes);
    const cause = pest
      ? "Pests spread fast in our climate — isolate the plant today, wipe with neem-oil solution (5ml/L), repeat in 5 days."
      : waterQuality && plant
        ? `Most likely water, not disease: ${(plant.names[0][0].toUpperCase() + plant.names[0].slice(1))} tip burn here is usually hard borewell water and salts. ${plant.regional_notes} Switch to rested (24-hr standing) water and flush the soil monthly.`
        : season.name === "summer" && q.includes("brown")
        ? "Most likely heat + hard-water salts, not disease: Jhansi summer sun scorches leaf edges and borewell water leaves salt burn. Move back from west glass, switch to rested (24-hr standing) water, flush soil monthly."
        : season.name === "monsoon"
          ? "Monsoon suspect #1 is overwatering/root rot: check drainage holes, empty saucers within 30 min, hold water until topsoil dries 2+ inches."
          : season.name === "winter"
            ? "Winter suspect #1 is cold + overwatering: move away from cold glass/drafts, water sparingly mid-morning only."
            : "Check light, drainage and watering rhythm in that order — 80% of indoor issues are one of those three.";
    const head = plant ? `Likely issue with your ${plant.names[0]}:\n\n` : "Diagnosis:\n\n";
    const action = `\n\nImmediate action: ${cause}`;
    const esc = plant
      ? escalate(plant)
      : `\n\n⚠️ Spreading fast or >30% leaves affected? → ${SERVICE_CTA.mali_on_door}.`;
    const pestEsc = pest ? `\n\n⚠️ Infestations spread to neighbours — if it covers multiple plants → ${SERVICE_CTA.mali_on_door}.` : "";
    return `${head}${cause}${action}${esc}${pestEsc}\n\n${seasonLine}`;
  }

  // Plant-specific info
  const plant = findPlant(q);
  if (plant) {
    return `${plant.names[0].replace(/^\w/, (c) => c.toUpperCase())} — Bundelkhand cheat sheet:\n\n• May-hardiness: ${"★".repeat(plant.may_rating)}${"☆".repeat(5 - plant.may_rating)}\n• Light: ${plant.light}\n• Regional notes: ${plant.regional_notes}\n• Right now (${season.name}): ${seasonAdvice(plant, month)}\n\n${seasonLine}${escalate(plant)}`;
  }

  // Season lookup sanity (keeps engine honest about SEASONS data)
  void SEASONS;

  return `I can help with that — tell me which plant it's about and I'll apply Jhansi-season rules.\n\nThings I answer well: repotting timing, fertilizing, watering schedules, brown/yellow leaves, balcony picks, low-light picks.\n\n${seasonLine}`;
}
