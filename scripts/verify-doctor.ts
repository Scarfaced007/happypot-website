import { answerQuestion } from "@/lib/doctor";

let pass = 0;
let fail = 0;
function check(name: string, q: string, month: number, must: string[]) {
  const a = answerQuestion(q, month);
  const missing = must.filter((m) => !a.toLowerCase().includes(m.toLowerCase()));
  if (missing.length === 0) {
    pass++;
    console.log(`PASS ${name}`);
  } else {
    fail++;
    console.log(`FAIL ${name} — missing [${missing.join("; ")}]\n---\n${a}\n---`);
  }
}

check("repot-ban-may", "Can I repot my spider plant in May?", 5, ["not now", "october"]);
check("fertilize-ban-dec", "Should I fertilize my rubber plant in December?", 12, ["hold", "dormant"]);
check("water-winter-snake", "How often do I water snake plant in winter?", 1, ["monthly", "mid-morning"]);
check("spider-brown-summer", "Why are my spider plant tips brown?", 6, ["hard borewell water", "salts"]);
check("dracaena-tips", "My dracaena leaf tips are browning.", 10, ["fluoride", "rested"]);
check("rubber-may-sun", "Where should my rubber plant sit in May?", 5, ["west"]);
check("jade-monsoon", "My jade is dying in August.", 8, ["overwatering", "drainage"]);
check("fern-escalate", "My boston fern keeps crisping despite misting.", 5, ["mali on door"]);
check("mealy-escalate", "White mealy bugs all over my croton, spreading.", 7, ["mali on door"]);
check("fiddle-route", "I want a fiddle leaf fig for my living room.", 10, ["consultation"]);
check("aglaonema-cold", "Half my aglaonema leaves melted after a cold night.", 1, ["consultation", "mali"]);
check("balcony-may", "Which plant survives a hot Jhansi balcony in May?", 5, ["snake", "fern"]);
check("lowlight", "Recommend a low-light plant for a north-facing room.", 11, ["aglaonema"]);
check("bamboo-bathroom", "Is lucky bamboo ok in a dark bathroom?", 6, ["weekly", "mosquito"]);
check("syngonium-cheatsheet", "How do I care for syngonium?", 6, ["pebble", "mist"]);

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
