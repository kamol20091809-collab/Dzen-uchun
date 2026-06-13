/*
 * SAT-style practice question bank.
 * Questions are written in the format and style of the official Digital SAT
 * (Reading & Writing + Math) for study purposes. They are original items,
 * not reproductions of any copyrighted past exam.
 *
 * Each item: { id, section, domain, difficulty, passage?, question, options[], answer (index), explanation }
 */
const QUESTION_BANK = [
  /* =========================================================
     MATH — Algebra
  ========================================================= */
  {
    id: "m1", section: "math", domain: "Algebra", difficulty: "easy",
    question: "If 3x + 7 = 22, what is the value of x?",
    options: ["3", "5", "7", "15"],
    answer: 1,
    explanation: "Subtract 7 from both sides: 3x = 15. Divide by 3: x = 5."
  },
  {
    id: "m2", section: "math", domain: "Algebra", difficulty: "easy",
    question: "A line passes through the points (0, 4) and (2, 10). What is the slope of the line?",
    options: ["2", "3", "4", "6"],
    answer: 1,
    explanation: "Slope = (10 − 4) / (2 − 0) = 6 / 2 = 3."
  },
  {
    id: "m3", section: "math", domain: "Algebra", difficulty: "medium",
    question: "If 2(x − 3) = 4x + 6, what is the value of x?",
    options: ["−6", "−3", "0", "3"],
    answer: 0,
    explanation: "Expand: 2x − 6 = 4x + 6. Subtract 2x: −6 = 2x + 6. Subtract 6: −12 = 2x, so x = −6."
  },
  {
    id: "m4", section: "math", domain: "Algebra", difficulty: "medium",
    question: "A car rental costs a flat fee of $30 plus $0.20 per mile driven. Which equation gives the total cost C, in dollars, for driving m miles?",
    options: ["C = 30m + 0.20", "C = 0.20m + 30", "C = 30.20m", "C = 0.20(m + 30)"],
    answer: 1,
    explanation: "The per-mile charge 0.20 multiplies the miles m, and the $30 flat fee is added once: C = 0.20m + 30."
  },
  {
    id: "m5", section: "math", domain: "Algebra", difficulty: "hard",
    question: "The system 2x + 3y = 12 and 4x − 3y = 6 has solution (x, y). What is the value of x + y?",
    options: ["3", "4", "5", "6"],
    answer: 2,
    explanation: "Add the two equations to eliminate y: 6x = 18, so x = 3. Substitute into 2x + 3y = 12: 6 + 3y = 12 → y = 2. Therefore x + y = 5.",
  },
  {
    id: "m6", section: "math", domain: "Algebra", difficulty: "medium",
    question: "If f(x) = 5x − 2, what is the value of f(4) − f(1)?",
    options: ["9", "12", "15", "18"],
    answer: 2,
    explanation: "f(4) = 5(4) − 2 = 18. f(1) = 5(1) − 2 = 3. So f(4) − f(1) = 18 − 3 = 15."
  },

  /* =========================================================
     MATH — Advanced Math
  ========================================================= */
  {
    id: "m7", section: "math", domain: "Advanced Math", difficulty: "medium",
    question: "What are the solutions to x² − 5x + 6 = 0?",
    options: ["x = 1 and x = 6", "x = 2 and x = 3", "x = −2 and x = −3", "x = −1 and x = 6"],
    answer: 1,
    explanation: "Factor: (x − 2)(x − 3) = 0, so x = 2 or x = 3 (since 2·3 = 6 and 2 + 3 = 5)."
  },
  {
    id: "m8", section: "math", domain: "Advanced Math", difficulty: "hard",
    question: "If x² + 6x + c is a perfect square trinomial, what is the value of c?",
    options: ["3", "6", "9", "12"],
    answer: 2,
    explanation: "A perfect square (x + a)² = x² + 2ax + a². Here 2a = 6, so a = 3 and c = a² = 9."
  },
  {
    id: "m9", section: "math", domain: "Advanced Math", difficulty: "medium",
    question: "Simplify the expression (x³ · x⁵) / x².",
    options: ["x⁶", "x⁷", "x¹⁰", "x¹⁵"],
    answer: 0,
    explanation: "Multiply by adding exponents: x³·x⁵ = x⁸. Divide by subtracting: x⁸ / x² = x⁶."
  },
  {
    id: "m10", section: "math", domain: "Advanced Math", difficulty: "hard",
    question: "The function g is defined by g(x) = 2x² − 8x + 5. For what value of x does g reach its minimum value?",
    options: ["−2", "1", "2", "4"],
    answer: 2,
    explanation: "The vertex of ax² + bx + c is at x = −b/(2a) = −(−8)/(2·2) = 8/4 = 2."
  },

  /* =========================================================
     MATH — Problem Solving & Data Analysis
  ========================================================= */
  {
    id: "m11", section: "math", domain: "Problem Solving & Data Analysis", difficulty: "easy",
    question: "A shirt originally priced at $40 is on sale for 25% off. What is the sale price?",
    options: ["$10", "$15", "$30", "$35"],
    answer: 2,
    explanation: "25% of $40 is $10. The sale price is $40 − $10 = $30."
  },
  {
    id: "m12", section: "math", domain: "Problem Solving & Data Analysis", difficulty: "medium",
    question: "The ratio of cats to dogs at a shelter is 3 to 5. If there are 24 cats, how many dogs are there?",
    options: ["15", "32", "40", "45"],
    answer: 2,
    explanation: "If 3 parts = 24 cats, then 1 part = 8. Dogs = 5 parts = 5 × 8 = 40."
  },
  {
    id: "m13", section: "math", domain: "Problem Solving & Data Analysis", difficulty: "medium",
    question: "The average (arithmetic mean) of 5 numbers is 12. If one number is removed and the average of the remaining 4 numbers is 11, what was the removed number?",
    options: ["8", "12", "16", "20"],
    answer: 2,
    explanation: "Sum of 5 numbers = 5 × 12 = 60. Sum of 4 numbers = 4 × 11 = 44. Removed number = 60 − 44 = 16."
  },
  {
    id: "m14", section: "math", domain: "Problem Solving & Data Analysis", difficulty: "hard",
    question: "A quantity grows from 200 to 250. What is the percent increase?",
    options: ["20%", "25%", "40%", "50%"],
    answer: 1,
    explanation: "Increase = 250 − 200 = 50. Percent increase = 50 / 200 = 0.25 = 25%."
  },

  /* =========================================================
     MATH — Geometry & Trigonometry
  ========================================================= */
  {
    id: "m15", section: "math", domain: "Geometry & Trigonometry", difficulty: "easy",
    question: "A right triangle has legs of length 6 and 8. What is the length of the hypotenuse?",
    options: ["10", "12", "14", "48"],
    answer: 0,
    explanation: "By the Pythagorean theorem: √(6² + 8²) = √(36 + 64) = √100 = 10."
  },
  {
    id: "m16", section: "math", domain: "Geometry & Trigonometry", difficulty: "medium",
    question: "A circle has a radius of 5. What is its area? (Use π for pi.)",
    options: ["10π", "25π", "50π", "100π"],
    answer: 1,
    explanation: "Area of a circle = πr² = π(5²) = 25π."
  },
  {
    id: "m17", section: "math", domain: "Geometry & Trigonometry", difficulty: "medium",
    question: "In a triangle, two angles measure 40° and 75°. What is the measure of the third angle?",
    options: ["55°", "65°", "75°", "115°"],
    answer: 1,
    explanation: "The angles of a triangle sum to 180°. So the third angle = 180° − 40° − 75° = 65°."
  },
  {
    id: "m18", section: "math", domain: "Geometry & Trigonometry", difficulty: "hard",
    question: "A cube has a volume of 64 cubic centimeters. What is the surface area of the cube, in square centimeters?",
    options: ["16", "48", "96", "128"],
    answer: 2,
    explanation: "Edge = ∛64 = 4 cm. Surface area = 6 × edge² = 6 × 16 = 96 cm²."
  },

  /* =========================================================
     READING & WRITING — Craft & Structure (Vocabulary in context)
  ========================================================= */
  {
    id: "r1", section: "reading-writing", domain: "Craft & Structure", difficulty: "easy",
    question: "Which choice completes the text with the most logical and precise word or phrase?",
    passage: "Although the new policy was intended to reduce traffic, its effects were largely ______: congestion in the city center remained almost exactly as severe as before.",
    options: ["negligible", "harmful", "immediate", "controversial"],
    answer: 0,
    explanation: "The clause explains that congestion was unchanged, so the policy's effects were 'negligible' (very small). 'Harmful' and 'controversial' aren't supported, and 'immediate' contradicts the lack of change."
  },
  {
    id: "r2", section: "reading-writing", domain: "Craft & Structure", difficulty: "medium",
    passage: "The author's tone in describing the abandoned factory shifts from clinical detachment to unmistakable ______, as phrases like 'a graveyard of ambition' begin to replace neutral technical descriptions.",
    question: "Which choice completes the text with the most logical and precise word or phrase?",
    options: ["indifference", "melancholy", "amusement", "optimism"],
    answer: 1,
    explanation: "The phrase 'a graveyard of ambition' is sad and reflective, signaling 'melancholy.' This contrasts with the earlier 'clinical detachment.'"
  },
  {
    id: "r3", section: "reading-writing", domain: "Craft & Structure", difficulty: "hard",
    passage: "Far from being a ______ figure, the scientist welcomed challenges to her hypotheses, treating each objection as an opportunity to refine her model rather than a threat to defend against.",
    question: "Which choice completes the text with the most logical and precise word or phrase?",
    options: ["dogmatic", "meticulous", "renowned", "collaborative"],
    answer: 0,
    explanation: "'Far from being' signals a contrast with welcoming challenges. A 'dogmatic' person rigidly defends fixed beliefs, the opposite of welcoming objections."
  },

  /* =========================================================
     READING & WRITING — Information & Ideas
  ========================================================= */
  {
    id: "r4", section: "reading-writing", domain: "Information & Ideas", difficulty: "medium",
    passage: "Honeybees communicate the location of food using a 'waggle dance.' The angle of the dance relative to vertical indicates the direction of the food source relative to the sun, while the duration of the waggle phase corresponds to the distance. Longer waggles signal food that is farther away.",
    question: "Based on the text, what can be concluded about a honeybee that performs a long waggle phase?",
    options: [
      "The food source is located close to the hive.",
      "The food source is located far from the hive.",
      "The food source is directly toward the sun.",
      "The food source has already been depleted."
    ],
    answer: 1,
    explanation: "The text states the duration of the waggle phase corresponds to distance and that longer waggles signal food farther away. So a long waggle means the food is far."
  },
  {
    id: "r5", section: "reading-writing", domain: "Information & Ideas", difficulty: "hard",
    passage: "Researchers measured plant growth under three light colors. Plants under red light grew tallest but had thin stems; plants under blue light were shorter but had thick, sturdy stems; plants under white light showed moderate height and stem thickness. The team concluded that light color influences not just the amount of growth but its structural quality.",
    question: "Which finding, if true, would most directly support the researchers' conclusion?",
    options: [
      "Plants under all three colors received identical amounts of water.",
      "Plants grown in darkness did not grow at all.",
      "Changing light color consistently altered the ratio of height to stem thickness across repeated trials.",
      "Red light is more energy-efficient to produce than blue light."
    ],
    answer: 2,
    explanation: "The conclusion is that color affects structural quality (not just total growth). A consistent change in the height-to-thickness ratio with color directly supports that claim. The other options address unrelated factors."
  },
  {
    id: "r6", section: "reading-writing", domain: "Information & Ideas", difficulty: "medium",
    passage: "A study of city libraries found that branches offering free evening programming saw a 30% rise in weekday visits, while branches without such programming saw no significant change over the same period.",
    question: "Which choice best states the main idea of the text?",
    options: [
      "Libraries should remain open later every day of the week.",
      "Evening programming appears to be associated with increased weekday library visits.",
      "Most library visitors prefer to come in the evening.",
      "Libraries without programming are likely to close."
    ],
    answer: 1,
    explanation: "The contrast between branches with and without evening programming supports an association between programming and increased visits. The other choices overstate or distort the data."
  },

  /* =========================================================
     READING & WRITING — Expression of Ideas
  ========================================================= */
  {
    id: "r7", section: "reading-writing", domain: "Expression of Ideas", difficulty: "medium",
    passage: "A student wants to emphasize a contrast between two ideas. (1) The original design used a single large engine. (2) The updated design relies on several smaller, independently controlled engines.",
    question: "Which choice most effectively combines the two sentences to emphasize the contrast?",
    options: [
      "The original design used a single large engine, and the updated design relies on several smaller, independently controlled engines.",
      "The original design used a single large engine; whereas the updated design relies on several smaller, independently controlled engines.",
      "Whereas the original design used a single large engine, the updated design relies on several smaller, independently controlled engines.",
      "The original design used a single large engine the updated design relies on several smaller, independently controlled engines."
    ],
    answer: 2,
    explanation: "'Whereas' at the start clearly sets up a contrast between the two designs and is grammatically correct. Option B misuses 'whereas' after a semicolon, A is merely additive, and D is a run-on."
  },
  {
    id: "r8", section: "reading-writing", domain: "Expression of Ideas", difficulty: "easy",
    passage: "A writer wants to introduce a conclusion that follows logically from the preceding evidence about declining ice cover.",
    question: "Which transition word or phrase best fits at the beginning of the concluding sentence?",
    options: ["However,", "For example,", "Consequently,", "Nevertheless,"],
    answer: 2,
    explanation: "A logical conclusion drawn from evidence calls for a cause-and-effect transition like 'Consequently.' The others signal contrast or examples."
  },

  /* =========================================================
     READING & WRITING — Standard English Conventions
  ========================================================= */
  {
    id: "r9", section: "reading-writing", domain: "Standard English Conventions", difficulty: "easy",
    passage: "The committee ______ its decision after reviewing all of the public comments submitted during the open period.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: ["announce", "announced", "announcing", "to announce"],
    answer: 1,
    explanation: "The sentence needs a finite past-tense verb. 'Announced' correctly agrees with the singular subject 'committee' and completes the main clause."
  },
  {
    id: "r10", section: "reading-writing", domain: "Standard English Conventions", difficulty: "medium",
    passage: "The museum's newest exhibit, which features artifacts from three continents, ______ already drawn record crowds.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: ["have", "has", "having", "are"],
    answer: 1,
    explanation: "The subject is the singular 'exhibit' (the clause set off by commas is not the subject), so the singular 'has' is correct."
  },
  {
    id: "r11", section: "reading-writing", domain: "Standard English Conventions", difficulty: "medium",
    passage: "By the time the storm reached the coast, residents ______ already evacuated to higher ground.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: ["have", "has", "had", "having"],
    answer: 2,
    explanation: "An action completed before another past action requires the past perfect: 'had already evacuated.'"
  },
  {
    id: "r12", section: "reading-writing", domain: "Standard English Conventions", difficulty: "hard",
    passage: "The report identified three priorities ______ improving water quality, expanding green space, and reducing traffic noise.",
    question: "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [", ", ": ", "; ", " "],
    answer: 1,
    explanation: "A colon correctly introduces a list that follows a complete independent clause ('The report identified three priorities')."
  }
];
