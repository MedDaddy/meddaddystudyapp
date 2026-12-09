# Med Daddy — Established Project Standards
Updated: 2026-11-07. Current A&P textbook review rule through v9.11.19.

## Release workflow
- Work on the currently deployed GitHub **main** branch, after checking the live version. Never replace newer code with an old local build.
- Deliver a complete, integrated, validated Med Daddy release. No separate mini apps or staging files presented as a completed update.
- Preserve every other unit, interface conventions, bank, saved user progress, and backward compatibility.
- Keep rollback history and version numbering; verify script load order, syntax, question bank registration, working start controls, and no unexpected reloads. Do not add automatic mid-session page reloads.
- Keep the interface clean and coherent across PCT II and A&P II units. No developer status panels or redundant 10-, 15-, 20-question shortcut tiles.
- For **generated practice exams**, minimum selectable length is 50 questions. Allow 50, 75, 100, or full bank as available. A topic selection containing fewer than 50 does not silently produce a short exam.
- Preserved uploaded mocks keep their **original question count**; do not pad or alter an original mock merely to reach 50.
- Maintain the iPhone AI MCQ Answer Lab as an entirely separate repository/product; no cross-links or integration.

## Source policy, in priority order
1. Original uploaded lectures/slides and relevant uploaded textbook chapters.
2. Applicable Ontario PCP BLS PCS and ALS PCS (scope of practice, authorization, dosing, clinical constraints).
3. Instructor study guides and user-provided reviews, used to direct exam coverage.
4. Peer-written mock exams and alternate-test notes, used to predict emphasis and phrasing, **not** as authority when inconsistent with lectures or scope.
- Trace questions to the specific slide, review item or textbook section where available; never fabricate a citation.
- Never silently override the exact text of a preserved mock; flag suspected incorrect/ambiguous keys separately and explain any conflict.

## Permanent preserved mock policy
- **Every uploaded mock** is added as its **own named, accessible, original-preserved question deck**. Preserve question wording, ordering, answer options, and supplied answer key when present.
- Clearly distinguish source-supplied keys from independently verified answers; annotate suspected errors in a separate quality report, not by silently altering the preservation copy.
- Keep preserved mocks separate from generated questions and random exam pools unless intentionally included by the user.

## Permanent review-deck policy
- **Every uploaded review** gets its own named, distinct derived question deck, with complete coverage mapping item-by-item.
- Default coverage target: **five nonduplicate questions for each review point** where the source supports that depth; prioritize substantive, defensible questions over filler.
- Keep review-derived decks separately selectable, in the standard unit screen, with at least 50 questions per generated session when the deck has sufficient items.
- For infectious diseases, preserve the Chapter 39 slide/textbook core, the earlier instructor guide/high-yield bank, the later peer review, and the separate mock rather than merging or losing their provenance.

## Question quality — PCT II
- Multiple choice with exactly four answer options, **one defensible best keyed choice**.
- Instructor-level difficulty; patient information sufficient to reason; clinically meaningful, credible distractors, realistic symptoms and vitals when useful.
- Harder exam-style combinations are allowed: “both A and B,” “all of the above,” “neither,” and numbered process collections such as “1, 3, 5, 6.” Use sparingly and only when logically defensible; ensure one key and no accidental second correct combination.
- For directive steps, distinguish assessment, indication, contraindication, order, treatment, reassessment, and escalation; never imply an unauthorized PCP intervention.
- Answer rationale must explain why the key is best and specifically why each competing option is wrong, not generic boilerplate.
- Zero answer leakage (headings, dash/colon, embedded diagnosis, keyed phrases), no duplicate/near-duplicate stems, no implausible throwaway distractors, no stem/key mismatch, no unsupported details.
- Follow user exam feedback, including tricky wording and selective factual recall; maintain strong Ontario BLS/ALS directive emphasis overall.

## PCT II Medications Unit — established gold standard (user confirmed 2026-10-28)
- **Adopt the successful Infectious Diseases 50-question PCP Directives deck as the mandatory quality benchmark** for the upcoming all-medications PCT II unit. The user explicitly confirmed this was the style that helps most; do not regress to easy recall, generic distractors, or superficial explanations.
- Build **at least one complete, integrated 50+ question medications practice deck** in the existing Med Daddy UI, with standard 50/75/100/full exam sizes where available, not a cluster of small quizzes. Keep source decks and preserved mocks distinct.
- Questions should predominantly be **realistic PCP scenarios** with pertinent age/weight, vitals, symptoms, medication history, prior doses, allergies, level of awareness, stability and reassessment findings. Test the field decision, not just memorized drug definitions.
- Cover each medication and relevant Ontario PCP medical directive in the uploaded class material: **indications, contraindications, age/weight and vital-sign thresholds (including strict versus inclusive cutoffs), dose, concentration, formulation, route, maximum single and cumulative doses, intervals, repeats, sequencing, MED CHECK, need to patch/seek authorization, withholds, documentation, reassessment, adverse effects, and changing priorities.**
- Include accurate calculation problems for mg, mcg, mL, mg/kg, concentration, max-dose caps and relevant administration rates **only when supported by the course materials and current, applicable Ontario PCP directives**. Show the arithmetic in the post-answer rationale, never telegraph the key in the stem.
- Use **high-quality competing plans** and numbered combination options that test a *collection* of appropriate medications/actions (e.g., select 1, 2, and 4), plus subtle instructor-style qualifier traps. Each of four options must be plausible, and exactly one is defensibly best.
- For each item, include a specific rationale for the key **and separate, substantive rationales for every incorrect choice**; explain the exact condition, calculation, or scope rule that makes it wrong.
- Anchor questions in the **actual uploaded medication lecture, reviews, textbooks and applicable Ontario BLS/ALS PCS**; check exact revision of directives at build time. Preserve instructor-original mocks unchanged and flag their errors separately. Never invent a dose, threshold, protocol, or authorization or use general medical practice to silently replace a course source.
- Independently audit every deck for pharmacologic accuracy, math, answer leakage, distractor realism, ambiguous cases, near duplicates, scope errors and working startup. Preserve all existing units, saved progress, source provenance and the accepted clean Infectious Diseases UI.
- Treat the Infectious Diseases directive set as the **reference implementation**, not a bank of stems to copy with different drug names. Build genuinely varied and source-specific medication reasoning problems.

## PCT II Symptom Relief Drugs (SRDs) — official unit and exam goal (2026-11-02)
- The user's next medication-focused PCT II course unit is officially titled **Symptom Relief Drugs (SRDs)**. Use this name consistently in Med Daddy UI, release notes, plans and study resources. The current general-purpose home-screen **PCP Medication Mastery** is a useful foundation but is **not automatically the fully validated SRDs course unit**.
- **Scheduled SRDs exam: Monday, 2026-11-16.** It is immediately followed by **A&P II Endocrine on Tuesday, 2026-11-17**. Plan material coverage and spaced practice across both courses; avoid allocating all preparation to one exam.
- Build the dedicated SRDs unit using the user's **uploaded SRDs instructor slides, specific unit review, textbook chapter(s), original mocks, and Ontario PCP BLS/ALS PCS documents only**. Do not claim complete SRDs coverage until the user has supplied and the app has been audited against the unit materials.
- Base instructor-hard clinical medication questions on the **successful Infectious Diseases directive set**: correct indication/contraindication; exact dose, route, age/weight/vital threshold; dose calculations; repeat administration and maximums; drug interactions if specifically taught; MED CHECK; authorization; reassessment; and what to withhold. Use patient details when necessary, but **short, direct stems** and equally plausible close alternatives.
- Include **theory and mechanisms, medication class, onset/duration, pharmacology and patient assessment** where SRDs source slides explicitly teach these—do not assume the exam only tests directive algorithms. Course-specific review coverage and intact original mocks are mandatory.
- Keep each PCP role within exact current directives, distinguishing core from auxiliary/special-event authority. Preserve prior banks and scores, 50+/75/100/full integrated sessions, targeted weak-topic review and specific explanations for wrong choices.
- Release acceptance: map each SRDs instructor review objective and medication to question IDs, eliminate duplicate/ambiguous/incorrect dose keys, verify the exact BLS/ALS reference and treatment scope, run the launcher, and check other units remain intact.

## PCT II ECG Unit — 4-lead versus 12-lead gold standard (2026-10-30)
- **Two distinct, selectable ECG tracks:** 4-Lead Rhythm Interpretation (cardiac anatomy and conduction; pacemaker rates/failures; waveform/interval timing; paper/rate calculations; P–QRS relationships; AV blocks; sinus, atrial, junctional, ventricular and paced rhythms; patient stability/PCP decisions) and 12-Lead Interpretation (electrode landmarks; axis; coronary territories; ST/T and J-point analysis; reciprocal changes; posterior and right-sided extension; ischemia/infarction; BBB/STEMI mimics; current Ontario STEMI bypass decisions).
- Use a clean standard unit launcher and 50/75/100/full sessions; **default Instructor-Level Challenge** with heavily weighted new scenario/application questions. Keep 50-image-only original rhythm-strip practice and genuine 12-lead image inspection available in the correct sections. No 10- to 20-question micro-shortcut grid.
- Never manufacture or redraw alleged **authentic course tracings**. Preserve original image and provenance. Never label a 12-lead tracing with a diagnosis absent from the source without independent verification. Text-only scenarios must be identified as text-only.
- Preserve uploaded `ECG Practice (1).pdf` (20 four-lead + 30 twelve-lead original questions) as a distinct **original-preserved mock** once the actual PDF strip images, options and source keys can be faithfully imported. A separate unrelated authentic ECG strip bank does not substitute for that mock.
- Each uploaded ECG study guide or review gets an independent coverage map; expand 5 unique questions per review prompt when supportable, including challenging anatomy/theory/interpretation questions—not exclusively directive questions.
- Use the Chapter 30 textbook/lectures, 4-lead slides, 12-lead CTS teaching, ECG study tool, and other uploaded references. Treat old STEMI-bypass handouts as historical; **verify current Ontario BLS/ALS PCS separately** before using authorization or bypass thresholds.
- Audit unsafe shorthand (“irregular means AF,” “wide QRS means ventricular”): these are not universal rules. Challenge differential diagnoses and the context of the actual patient.
- Use the same successful Infectious/Medications directive-quality 4-option, one-best-answer, rationale-for-every-choice, source-anchored, no-answer-leakage standards. Verify live navigation, image loading, registry, preserved progress and question selection before claiming fully completed.

## Question quality — A&P II
- Use the same four-option, one-key, detailed-explanation QA standard.
- Prioritize terminology, anatomy, physiology, mechanisms, processes, sequences, cause/effect, subtle distinctions and exam-style wording over long PCT clinical scenarios.
- Instructor-hard without artificial trickery; cover all uploaded review points with multiple defensible variants.

## A&P II Lymphatic & Immune Systems — exam-standard implementation (2026-11-07)
- Assigned uploaded textbook **Patton A&P 11e Ch 31 Lymphatic System, Ch 32 Innate Immunity, Ch 33 Adaptive Immunity** plus Lymph immune review.doc, Immune System.ppt, the two full mock PDFs and marked practice feedback. Never invent content from inaccessible Kahoot pages.
- A&P style is the established **private-test** style: concise straightforward fact/mechanism/function/sequencing questions; four credible close distractors; one best answer; no unnecessary patient scenario padding or wordy abstract prompts. The original private test remains private and is not deployed as a public source deck.
- **Every one of the 14 instructor review points gets five distinct new questions**, with traceable review and Patton references. **Every one of the 19 embedded Immune System.ppt Quick Quiz prompts gets three distinct new questions**, with slide citation, independent clinical/science QA and individual incorrect-option explanations.
- A balanced **High-Yield 50** is a subset of authored questions, not fictitious additional bank count. Preserve original 250-item `A&P II LYMPH mock.pdf` and 250-item `A&P II Lymph Mock (1).pdf` independently and unchanged, source keys flagged as unverified.
- Use full-length 50/75/100/full as bank length allows, same Med Daddy engine/progress and no extra micro-quiz grid. Source mock original order is mandatory when taking the full original mock.
- The authored science bank excludes unrelated PCP directive management; original source mocks may contain PCP material without making it verified A&P instruction. Do not silently fix provided mock keys; flag and verify with the course where needed.

## A&P textbook end-of-chapter review source rule (v9.11.19)
- For an uploaded assigned A&P textbook, do not only check chapter headings/subject matter. **Read the actual end-of-chapter Review Questions and Critical Thinking Questions** for every assigned chapter before claiming complete textbook coverage.
- Map each original numbered book prompt to an **original authored exam-style 4-choice question** (not verbatim copying), with source chapter, Review vs Critical Thinking section, original question number, four plausible alternatives, one best answer, and individualized reasons for wrong answers. Include the thought process but avoid vague or long case stems.
- Identify exact and concept-overlap with the active instructor-review, lecture and original mock banks. Keep the textbook review selectable as its own bank; combine it with larger study pools only after dedup and launch checks.
- Use a minimum 50-question session where the bank allows; do not expose short micro-quiz tile grids. Keep original textbook text and already-preserved original mock PDFs unchanged.
- For A&P II Lymphatic specifically, Patton 11e chapters 31/32/33 contain **39 Review Questions + 17 Critical Thinking Questions** (24/15/17 respectively). The textbook-source deck is 56 questions in v9.11.19.

## Mandatory mock audit and distractor-quality gate (learned from A&P Lymph v9.11.15–17)
- Do not equate combined uploaded mock item counts with **independently useful question counts**. Compare every mock against every other mock and itself by normalized stem and overlapping concepts. Distinguish raw preserved archives from the **deduplicated, course-relevant live practice bank**.
- Check for incorrect/ambiguous source keys and multiple semantically valid answers; compare against uploaded assigned textbook/lecture and the appropriate directive only if the question is genuinely within PCT scope. **Keep original source material unchanged**, record disputed keys, and exclude uncertain/unrelated items from curated practice until verified.
- Detect extreme correct-letter bias. For reviewed practice derivatives, **move the actual correct answer text when reordering choices, then recalculate the A–D key**, never just reassign the letter. Avoid shuffling “Both A and B”/“All of the above” unless rewritten and re-verified; question-order shuffle should not corrupt stored progress.
- Structural QA is not enough: reject unrelated throwaway distractors, answer leakage, unrealistic or implausible alternatives, repeated stems/near-identical concepts, generic incorrect-option explanations, and vague or overly long questions. Require two or three credible competing choices for meaningful instructor-hard A&P practice.
- Preserve source provenance and original key metadata in cleaned practice; do not label all 500 raw mock source items “verified” merely because extracted keys parse. Distinguish original archive, source-screened practice, and independently authored questions.
- Guard deployment on all QA repair scripts loading, exactly four distinct choices, one defensible key, all named topic/review coverage, stable registry IDs, correct answer-content remapping, session launch counts, stored-progress safety, and exact version/script cache busting. Do not claim live browser QA without actually performing it.

## Study-mode rules
- Explain the selected answer after each question. Keep the screen uncluttered.
- Subsequent adaptive sessions favor **previously missed** and **entirely new** questions. Preserve the user's progress and statistics keys.
- No unnecessary repeated incorrect-answer boilerplate.

## QA before describing work as complete
- Verify source coverage, factual accuracy, PCP scope, answer keys, combinations, distinct plausible options, duplicates, leakage, rationale specificity, and quiz runtime behavior.
- Report remaining unverified or unfinished checks candidly. Do not call a staged file or a basic syntax check a full tested release.

## Fixed full-set launch and transparent distribution — 2026-11-29
- A tile promising a full set must launch the exact complete available bank, without a separate length dropdown or default 50 cap. A 50-question mock is a separate explicitly named tile. No silent truncation.
- For PCT II final instructor review, distribute questions in randomized concept rounds: each review point or vocabulary term appears once before repeated variants; interleave categories proportionally within each round. Preserve actual answer keys and original mock ordering. Full-set question count and unique IDs must be checked; report runtime discrepancies. Do not claim actual engine order without verifying it.
- Keep the curated clinical 50 and instructor-specific review distinct; automated ranking is not a substitute for question-level editorial review or source verification.

## Glossary quality gate (v9.11.57)
- No vague generated prompts such as “Which condition, finding or concept is best supported?” or “Which additional clinical association or mechanism...” in practice. Ask an explicit, answerable question with alternatives at comparable levels of specificity. Screen the exact keyed answer as a whole word/phrase regardless of length (iodine, opiate, ulcer, etc.). Do not label a mechanically generated question instructor-high merely because of metadata. Withhold defective items from ALL active registries while preserving archives; counts and coverage must reflect active questions.

## A&P II final practice — v9.11.58
- Follow the successful Lymphatic and Endocrine style: direct anatomy/function/sequence/feedback distinctions, no abstract boilerplate or paramedic treatment scenarios. Assess all choices individually; answer explanations must identify the exact mechanism or distinction. Final prep uses fixed-count tile buttons with unit-interleaved rounds and no hidden length cap. Equal quotas are a review design unless a cumulative instructor review supports other weighting. No claim of full final-review or original-textbook verification from inherited source locators alone.

## Exam-day rapid practice — v9.11.61
- When user requests big-picture repetitions, add a separate core/direct deck rather than forcing all questions to instructor-high complexity. Test one main concept per stem with plausible same-category choices; preserve harder decks. Full-set count and concept coverage still apply.

## A&P difficulty benchmark — v9.11.62
- User explicitly identifies the private Urinary exam as approximately 1-to-1 difficulty. For A&P core practice use that benchmark: short factual questions, familiar lecture terms, direct functions and locations, plausible same-category alternatives; avoid combining multiple mechanisms or advanced qualifications into one question. Preserve original private test; do not republish private wording. Instructor-high is not the default for rapid core practice.

## Next-cohort field safety and release gate — v9.11.63
- Drug-specific reference must be keyed by directive plus medication and patient eligibility, not drug name alone. Do not display a simplified dose table without source-verified age/weight/route/conditions/contraindications/authorization. Link official source and label unvalidated educational reference. Clinical use requires current official standards and local authorization. Separate core, auxiliary, special-event and chemical-exposure practice. Exact session count, no silent cap. Prioritize PCT II and A&P II for next cohort; no clinical or source certification based solely on a structure audit.
