// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  language: { n: "Languages", count: 2033, min: 12, person: 0, f: ["Writing system", "Family", "Official in"] },
  family: { n: "Language families", count: 978, min: 5, person: 0, f: [] },
  dialect: { n: "Dialects", count: 503, min: 8, person: 0, f: ["Dialect of"] },
  sign: { n: "Sign languages", count: 178, min: 4, person: 0, f: [] },
  conlang: { n: "Constructed languages", count: 120, min: 4, person: 0, f: ["Created by", "Writing system"] },
  script: { n: "Writing systems and alphabets", count: 904, min: 6, person: 0, f: ["Used for", "Direction", "Created by"] },
  letter: { n: "Letters and characters", count: 388, min: 15, person: 0, f: ["Script"] },
  text: { n: "Famous manuscripts and inscriptions", count: 516, min: 8, person: 0, f: ["Language", "Script", "Kept at"] },
  dictionary: { n: "Dictionaries", count: 43, min: 5, person: 0, f: ["Language", "Author"] },
  linguist: { n: "Linguists", count: 591, min: 20, person: 1, f: ["Known for", "Field", "Awards"] },
  calligrapher: { n: "Calligraphers and type designers", count: 724, min: 6, person: 1, f: ["Known for"] }
};
