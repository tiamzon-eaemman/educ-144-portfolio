import type { AppendixFile, Entry } from './types';

/**
 * Exit tickets ET-01 to ET-08, generated from the author's SCIENCE4_EXIT_TICKETS_TIAMZON.md.
 * Handouts and teacher's notes are in public/documents/; key and reflection text in src/writing/entries/et-0N/.
 * Decision rows use the file's class-wide rule with each ticket's own actions.
 */
export const exitTickets: Entry[] = [
  {
    id: 'ET-01', title: "Comparing Soil Types", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can compare sandy, clay, silt and loam soil by their appearance, texture and how much water they hold.",
    objectiveIds: ['OBJ-01'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-01', 'APP-ET-01-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "start the soil and plant growth investigation." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "run a hands-on station with real soil samples. Pupils do the \"feel test\" (rub between fingers) and the \"squeeze test\" (form a ball when damp) while a pupil who got it explains what they notice." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "repeat the water-holding demonstration with four clear cups and funnels so pupils see the drained water side by side, then complete a sorting chart together." },
    ],
  },
  {
    id: 'ET-02', title: "Soil and Plant Growth", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can use plant observations to explain how different soils may affect plant growth.",
    objectiveIds: ['OBJ-02'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-02', 'APP-ET-02-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to the weather lessons, and use the class seedlings for the performance task." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "work with pairs using a claim–evidence frame (\"___ soil was best because the table shows ___ and ___\") on a new mini data set." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "model claim–evidence–reasoning on the board with a think-aloud, then have the class redo Q3 together using the drainage demonstration from the previous lesson." },
    ],
  },
  {
    id: 'ET-03', title: "Weather Characteristics and Instruments", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can name the characteristics of weather and the tool or way used to observe each one.",
    objectiveIds: ['OBJ-03'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-03', 'APP-ET-03-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to using the instruments at the weather station." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "play a matching card game in a small group (characteristic cards and instrument cards), with pupils saying aloud what each instrument measures." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "set up quick instrument stations with real instruments or large photos, and have pupils complete a graphic organizer (\"This tool, this measures, it tells us ___\") as a class." },
    ],
  },
  {
    id: 'ET-04', title: "Recording Today's Weather", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can use a thermometer, rain gauge and wind vane to measure or observe and record today's weather.",
    objectiveIds: ['OBJ-04'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-04', 'APP-ET-04-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "start keeping the class weather log daily for the performance task." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "practice in a small group with the teacher, reading an enlarged picture of a thermometer scale and rain gauge markings, and using a toy wind vane with a fan to practice the \"from\" direction." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "demonstrate reading each instrument at eye level for the whole class, then do a guided reading together before pupils try again the next day." },
    ],
  },
  {
    id: 'ET-05', title: "Reading Weather Records and Staying Safe", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can use a weather record to predict a possible change and choose a safe action.",
    objectiveIds: ['OBJ-05'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-05', 'APP-ET-05-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to the lessons on the Sun." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "give pairs a different short record with guiding questions (\"What is going up? What is going down? So what might happen next?\")." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "model reading the record's trend on the board, then role-play safety scenarios for floods, thunderstorms and extreme heat as a class." },
    ],
  },
  {
    id: 'ET-06', title: "Getting to Know the Sun", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can describe what the Sun is made of, how large it is compared with Earth and the energy it gives us.",
    objectiveIds: ['OBJ-06'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-06', 'APP-ET-06-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to the shadow stick investigation." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "give a small group a \"true or fix-it\" card sort of Sun facts, using the class reference to check each card." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "show a size model to the whole class (a marble for Earth next to a circle about 1 meter wide for the Sun), then reread the relevant part of the reference together." },
    ],
  },
  {
    id: 'ET-07', title: "Following a Shadow Stick", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can describe how a shadow changes and explain why the Sun seems to move across the sky.",
    objectiveIds: ['OBJ-07'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-07', 'APP-ET-07-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to the lesson on the importance of the Sun, and continue the shadow stick performance task." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "run a small group demonstration with a flashlight and an upright pencil. Pupils move the flashlight from \"east\" to \"west\" and watch the shadow change." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "do a whole-class demonstration with a globe and a lamp, turning the globe so pupils see how a spinning Earth makes the Sun appear to move." },
    ],
  },
  {
    id: 'ET-08', title: "Why the Sun Matters to Living Things", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can explain at least two ways the Sun helps living things survive.",
    objectiveIds: ['OBJ-08'], cognitiveLevels: null, status: 'formative', week: null, estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-08', 'APP-ET-08-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to the written work on the importance of the Sun." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "have a small group draw a simple food chain (Sun → leaf → grasshopper → bird) and explain each arrow aloud." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "reread the class source together, build the food chain diagram on the board, and have pupils add one more benefit of the Sun as a class." },
    ],
  },
  {
    id: 'ET-09', title: "Water as a Basic Need", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can explain why plants and animals need water.",
    objectiveIds: ['OBJ-W1'], cognitiveLevels: "Understanding (LOTS)", status: 'formative', week: "4", estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-09', 'APP-ET-09-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "start preparing the seedlings for the soil and plant growth investigation." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "a small-group card match of plants and animals with the right water-care actions, with pupils explaining each match aloud." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "compare photos of a healthy plant and a wilted plant as a class, talk about what water does inside living things, then give a new ticket. (Never leave a real plant or animal without water just to demonstrate.)" },
    ],
  },
  {
    id: 'ET-10', title: "Energy Causes Change", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can identify light, sound and heat energy in everyday changes.",
    objectiveIds: ['OBJ-E1'], cognitiveLevels: "Understanding (LOTS)", status: 'formative', week: "1", estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-10', 'APP-ET-10-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to sources and uses of energy." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "a small-group card sort that pairs each energy situation with the kind of energy and the change it causes." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "short demonstrations with a flashlight, a drum and a cup of warm water handled by the teacher, followed by a new ticket with different examples." },
    ],
  },
  {
    id: 'ET-11', title: "Energy Around Us", type: 'exit-ticket', format: 'Exit ticket · 3–5 minutes',
    outcome: "I can name sources of light, sound and heat energy and say how people use them.",
    objectiveIds: ['OBJ-E2'], cognitiveLevels: "Applying (LOTS)", status: 'formative', week: "2", estimatedTime: '3–5 minutes',
    appendixIds: ['APP-ET-11', 'APP-ET-11-NOTES'],
    decisions: [
      { evidence: "About 80% or more of the class at “Got it”", action: "Move on", next: "proceed to AS-05 and then to soils." },
      { evidence: "About 50% to 79% of the class at “Got it”", action: "Regroup", next: "pairs sort pictures of familiar objects into light, sound and heat, and say one use for each." },
      { evidence: "Below 50% of the class at “Got it”", action: "Reteach", next: "a short guided walk around the classroom and school grounds, with the teacher modelling one source-and-use pair before pupils try a new ticket." },
    ],
  },
];

export const exitTicketFiles: AppendixFile[] = [
  { id: 'APP-ET-01', entryIds: ['ET-01'], title: "Exit Ticket 1: Comparing Soil Types (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-01_handout.pdf', version: 'Final' },
  { id: 'APP-ET-01-NOTES', entryIds: ['ET-01'], title: "Exit Ticket 1: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-01_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-02', entryIds: ['ET-02'], title: "Exit Ticket 2: Soil and Plant Growth (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-02_handout.pdf', version: 'Final' },
  { id: 'APP-ET-02-NOTES', entryIds: ['ET-02'], title: "Exit Ticket 2: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-02_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-03', entryIds: ['ET-03'], title: "Exit Ticket 3: Weather Characteristics and Instruments (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-03_handout.pdf', version: 'Final' },
  { id: 'APP-ET-03-NOTES', entryIds: ['ET-03'], title: "Exit Ticket 3: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-03_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-04', entryIds: ['ET-04'], title: "Exit Ticket 4: Recording Today's Weather (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-04_handout.pdf', version: 'Final' },
  { id: 'APP-ET-04-NOTES', entryIds: ['ET-04'], title: "Exit Ticket 4: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-04_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-05', entryIds: ['ET-05'], title: "Exit Ticket 5: Reading Weather Records and Staying Safe (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-05_handout.pdf', version: 'Final' },
  { id: 'APP-ET-05-NOTES', entryIds: ['ET-05'], title: "Exit Ticket 5: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-05_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-06', entryIds: ['ET-06'], title: "Exit Ticket 6: Getting to Know the Sun (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-06_handout.pdf', version: 'Final' },
  { id: 'APP-ET-06-NOTES', entryIds: ['ET-06'], title: "Exit Ticket 6: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-06_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-07', entryIds: ['ET-07'], title: "Exit Ticket 7: Following a Shadow Stick (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-07_handout.pdf', version: 'Final' },
  { id: 'APP-ET-07-NOTES', entryIds: ['ET-07'], title: "Exit Ticket 7: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-07_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-08', entryIds: ['ET-08'], title: "Exit Ticket 8: Why the Sun Matters to Living Things (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-08_handout.pdf', version: 'Final' },
  { id: 'APP-ET-08-NOTES', entryIds: ['ET-08'], title: "Exit Ticket 8: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-08_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-09', entryIds: ['ET-09'], title: "Exit Ticket 9: Water as a Basic Need (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-09_handout.pdf', version: 'Final' },
  { id: 'APP-ET-09-NOTES', entryIds: ['ET-09'], title: "Exit Ticket 9: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-09_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-10', entryIds: ['ET-10'], title: "Exit Ticket 10: Energy Causes Change (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-10_handout.pdf', version: 'Final' },
  { id: 'APP-ET-10-NOTES', entryIds: ['ET-10'], title: "Exit Ticket 10: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-10_teacher-notes.pdf', version: 'Final' },
  { id: 'APP-ET-11', entryIds: ['ET-11'], title: "Exit Ticket 11: Energy Around Us (pupil handout)", type: 'Exit Ticket', path: 'documents/ET-11_handout.pdf', version: 'Final' },
  { id: 'APP-ET-11-NOTES', entryIds: ['ET-11'], title: "Exit Ticket 11: teacher’s notes and answer key", type: 'Answer Key', path: 'documents/ET-11_teacher-notes.pdf', version: 'Final' },
];
