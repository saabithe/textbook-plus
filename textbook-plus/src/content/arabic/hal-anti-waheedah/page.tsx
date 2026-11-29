import { Callout } from "@/components/content/Callout";
import { ExerciseQa } from "@/components/content/ExerciseQa";
import { Expandable } from "@/components/content/Expandable";
import { Highlight } from "@/components/content/Highlight";
import { TableCard } from "@/components/content/data/TableCard";

/**
 * Chapter 10 — هَلْ أَنْتِ وَحِيدَةٌ...؟ / Hal Anti Waheedatun...?
 * Unit 4: إِلَى شَاطِئِ الْأَمَانِي (To the Shore of Hopes)
 *
 * All text supplied by the user. The paragraph on the Hijrah is merged into
 * the numbered narrative; Activity 3 is merged into the grammar section.
 */

type Pair = { arabic: string; english: string };
type Answered = Pair & { gloss?: string; back?: string };

/* ── Opening questions ─────────────────────────────────────────────────── */

const OPENING_QUESTIONS: Answered[] = [
  {
    arabic: "بِأَيِّ اِسْمٍ لُقِّبَ أَبُو أُمَيَّةَ وَالِدُ أُمِّ سَلَمَةَ؟",
    english: "زَادُ الرَّكْبِ",
    gloss: "Zaad ar-Rakb = Provision of the caravan/travelers",
    back: "By what title/nickname was Abu Umayyah, the father of Umm Salama, known?",
  },
  {
    arabic: "مَنْ وَالِدُ أُمِّ سَلَمَةَ؟",
    english: "أَبُو أُمَيَّةَ",
    gloss: "Abu Umayyah",
    back: "Who is the father of Umm Salama?",
  },
];

/* ── The Hijrah narrative — numbered lines + merged paragraph ─────────── */

const NARRATIVE: Pair[][] = [
  [
    {
      arabic:
        "هٰذَا الدَّرْسُ قِصَّةٌ تَارِيخِيَّةٌ لِلْهِجْرَةِ أُمِّ سَلَمَةَ مَعَ زَوْجِهَا أَبِي سَلَمَةَ وَابْنِهَا سَلَمَةَ",
      english:
        "This lesson is a historical story of the migration (Hijrah) of Umm Salama with her husband Abu Salama and her son Salama.",
    },
    {
      arabic:
        '"هَلْ أَنْتِ وَحِيدَةٌ" قِصَّةٌ تَارِيخِيَّةٌ مِنْ هِجْرَةِ أُمِّ سَلَمَةَ رَضِيَ اللَّهُ عَنْهَا.',
      english:
        '"Are You Alone?" is a historical story from the migration (Hijrah) of Umm Salama (may Allah be pleased with her).',
    },
    {
      arabic:
        "كَانَتْ هِيَ وَزَوْجُهَا وَابْنُهَا مِنَ السَّابِقِينَ الْأَوَّلِينَ إِلَى الْإِسْلَامِ، وَوَاجَهَتْ هَذِهِ الْأُسْرَةُ صُعُوبَاتٍ شَدِيدَةً فِي هِجْرَتِهِمْ إِلَى الْمَدِينَةِ.",
      english:
        "She, her husband, and her son were among the earliest to accept Islam, and this family faced severe hardships in their migration to Madinah.",
    },
  ],
  [
    {
      arabic:
        'اِسْمُهَا الْحَقِيقِيُّ هِنْدُ بِنْتُ أَبِي أُمَيَّةَ. وَكُنْيَةُ أَبِيهَا "بِنْتُ زَادِ الرَّاكِبِ"',
      english:
        "Her real name is Hind bint Abi Umayya, and her father's honorific title was Zaad ar-Rakib (Provider of the Traveler).",
    },
  ],
  [
    {
      arabic: "هِيَ نَمُوذَجٌ لِلشَّجَاعَةِ وَتَضْحِيَةٍ فِي سَبِيلِ اللَّهِ",
      english: "She is a role model for courage and sacrifice in the cause of Allah.",
    },
    {
      arabic:
        "ضَحَّتْ أُمُّ سَلَمَةَ حَيَاتَهَا فِي سَبِيلِ اللَّهِ وَصَارَتْ نَمُوذَجًا لِنِسَاءِ الْمُؤْمِنِينَ.",
      english:
        "Umm Salama sacrificed her life/comfort for the sake of Allah and became a role model for the women of the believers.",
    },
  ],
  [
    {
      arabic:
        "هِيَ هَاجَرَتْ مَعَ عَشِيرَتِهَا مِنْ مَكَّةَ، بَلْ مَنَعَتْ قَبِيلَتُهَا بَنُو مُغِيرَةَ طَرِيقَهُمْ وَحَبَسَتْهَا وَحَدَثَ الْفِرَاقُ بَيْنَهُمْ",
      english:
        "She intended to migrate from Makkah with her family, but her tribe, Banu Mughirah, blocked their path, imprisoned her, and separation occurred between them.",
    },
    {
      arabic:
        "لَمَّا هَاجَرَتْ أُمُّ سَلَمَةَ مَعَ زَوْجِهَا وَابْنِهَا مَنَعَتْهَا قَبِيلَتُهَا بَنُو الْمُغِيرَةِ، فَنَزَعَتْ قَبِيلَةُ أَبِي سَلَمَةَ بَنُو عَبْدِ الْأَسَدِ ابْنَهَا مِنْهَا وَفَرَّقَ بَيْنَهُمْ،",
      english:
        "When Umm Salama migrated with her husband and son, her tribe, Banu al-Mughirah, stopped/prevented her, while Abu Salamah's tribe, Banu Abd al-Asad, forcibly took her son away from her and separated them,",
    },
  ],
  [
    {
      arabic: "وَلَكِنَّهَا صَبَرَتْ فِي سَبِيلِ اللَّهِ وَتَوَكَّلَتْ عَلَيْهِ،",
      english:
        "Yet she remained patient for the sake of Allah and placed her trust (Tawakkul) in Him,",
    },
    {
      arabic:
        "وَكَانَتْ مِنْ عَادَةِ أُمِّ سَلَمَةَ فِي تِلْكَ الْحَالَةِ الْمُؤْلِمَةِ أَنْ تَخْرُجَ إِلَى الْمَكَانِ الَّذِي شَهِدَ مَأْسَاتِهَا كُلَّ صَبَاحٍ وَتَجْلِسَ هُنَاكَ بَاكِيَةً حَتَّى يُخَيِّمَ عَلَيْهَا اللَّيْلُ.",
      english:
        "And it was Umm Salama's habit in that painful situation to go out every morning to the place that witnessed her tragedy and sit there weeping until nightfall covered her.",
    },
  ],
  [
    {
      arabic:
        "بَعْدَ سَنَةٍ وَاحِدَةٍ أُذِنَتْ لِلْخُرُوجِ إِلَى الْمَدِينَةِ، فَأَخَذَتِ ابْنَهَا سَلَمَةَ وَخَرَجَتْ إِلَى الْمَدِينَةِ وَحْدَهَا",
      english:
        "After one year, she was granted permission to leave for Al-Madinah; so she took her son Salama and set out toward Al-Madinah alone.",
    },
  ],
  [
    {
      arabic:
        "بَلْ فِي طَرِيقٍ، مِنْ لَقِيَتْ رَجُلًا كَرِيمًا فِي الصَّحْرَاءِ اسْمُهُ عُثْمَانُ بْنُ طَلْحَةَ",
      english: "On the way, she met a noble man in the desert named Uthman ibn Talha.",
    },
    {
      arabic:
        "هُوَ سَاعَدَهَا فِي هِجْرَتِهَا وَأَوْصَلَهَا آمِنَةً إِلَى الْمَدِينَةِ وَالتَّحَقَتْ بِزَوْجِهَا",
      english:
        "He helped her in her migration and safely delivered her to Medina, and she joined her husband",
    },
    {
      arabic:
        'فَقَالَتْ عَنْ عُثْمَانَ بْنِ طَلْحَةَ هَذِهِ الْعِبَارَةَ "مَا رَأَيْتُ رَجُلاً مِنَ الْعَرَبِ أَشْرَفَ مِنْهُ وَأَكْرَمَ"',
      english:
        'She said about Othman bin Talha this phrase: "I have not seen a man from the Arabs more noble or generous than him"',
    },
  ],
  [
    {
      arabic:
        "وَتَدَخَّلَ فِي أَمْرِهَا رَجُلٌ مِنْ أَهْلِهَا الَّذِي رَقَّ لِحَالِهَا، فَوَفَّقَهَا اللَّهُ لِلْهِجْرَةِ وَلِلْوُصُولِ إِلَى زَوْجِهَا مَعَ ابْنِهَا بِالْمَدِينَةِ.",
      english:
        "A man from her own family intervened in her matter because his heart softened at her condition, and Allah granted her success to migrate and reunite with her husband and son in Madinah.",
    },
  ],
  [
    {
      arabic:
        "تَزَوَّجَهَا النَّبِيُّ (صْ) بَعْدَ اِسْتِشْهَادِ زَوْجِهَا فِي غَزْوَةِ أُحُدٍ وَصَارَتْ مِنْ أُمَّهَاتِ الْمُؤْمِنِينَ",
      english:
        "The Prophet (PBUH) married her after the martyrdom of her husband in the Battle of Uhud, and she became one of the Mothers of the Believers",
    },
    {
      arabic: "كَانَتْ مِنْ أَفْضَلِ الزَّوْجَاتِ النَّبِيِّ (صْ)",
      english: "She was one of the best wives of the Prophet (PBUH)",
    },
  ],
];

/* ── Activity 1 ────────────────────────────────────────────────────────── */

const ACTIVITY_ONE = {
  quote: "عَلَى مَا تَدُرُّ رَبَّكَ وَأَنْتَ تَسِيرُ الْبِلادَ",
  quoteEn: "Upon what do you praise your Lord while you are traveling through the lands?",
  items: [
    {
      question: "مَنْ قَائِلُ هَذِهِ الْكَلِمَاتِ",
      questionEn: "Who is the speaker of these words?",
      answer: "هَذَا سُؤَالُ رِجَالِ بَنُو مُغِيرَةَ",
      answerEn: "This is the question of the men of Banu Mughirah.",
    },
    {
      question: 'مَنْ هِيَ "الصَّاحِبَةُ"',
      questionEn: 'Who is the "companion"?',
      answer: "هِيَ أُمُّ سَلَمَةَ",
      answerEn: "She is Um Salama.",
    },
    {
      question: "مَا اسْمُهَا الْحَقِيقِيُّ",
      questionEn: "What is her real name?",
      answer: "هِنْدُ بِنْتُ أَبِي أُمَيَّةَ",
      answerEn: "Her real name is Hind bint Abi Umayyah.",
    },
  ],
};

/* ── Activity 2 ────────────────────────────────────────────────────────── */

const ACTIVITY_TWO = {
  quote: "مَا صَحِبْتُ رَجُلاً مِنَ الْعَرَبِ أَشْرَفَ مِنْهُ وَأَكْرَمَ",
  quoteEn: "I have not accompanied a man from the Arabs more noble or generous than him.",
  answer: [
    {
      arabic: 'هَذِهِ الْعِبَارَةُ صِفَةُ الْقِصَّةِ "عَلَى أَنْتِ وَحِيدَةً"',
      english: 'This phrase describes the story "While you are alone."',
    },
    {
      arabic:
        "هَذِهِ شَهَادَةُ السُّلُوكِ لِعُثْمَانَ بْنِ طَلْحَةَ مِنْ جِهَةِ أُمِّ سَلَمَةَ",
      english:
        "This is a testimony of behavior for Othman bin Talha from the perspective of Um Salama.",
    },
    {
      arabic: "لأَنَّهُ سَاعَدَهَا طِوَالَ هِجْرَتِهَا فِي الصَّحْرَاءِ",
      english: "Because he helped her throughout her migration in the desert,",
    },
    {
      arabic: "وَأَوْصَلَهَا إِلَى الْمَدِينَةِ أَمِينَةً",
      english: "and delivered her safely to Medina.",
    },
  ],
};

/* ── Grammar A: attached pronoun ───────────────────────────────────────── */

const ATTACHED_EXAMPLES = [
  {
    arabic: "اِشْتَرَيْتُ قَلَمًا",
    english: "I bought a pen.",
    note: "تُ = attached subject pronoun on verb",
  },
  {
    arabic: "بَيْتِي جَدِيدٌ",
    english: "My house is new.",
    note: "يْ = attached possessive pronoun on noun",
  },
  {
    arabic: "بَيْتُهُ فِي الْقَرْيَةِ",
    english: "His house is in the village.",
    note: "هُ = attached possessive pronoun on noun",
  },
  {
    arabic: "هَلْ عِنْدَكَ قَلَمٌ؟",
    english: "Do you have a pen?",
    note: "كَ = attached pronoun on adverb/prepositional phrase",
  },
];

const ATTACHED_MODEL = [
  { sentence: "اِشْتَرَيْتُ قَلَمًا", pronoun: "ـتُ", note: "attached to اِشْتَرَيْ" },
  { sentence: "بَيْتِي جَدِيدٌ", pronoun: "ـيْ", note: "attached to بَيْت" },
  { sentence: "بَيْتُهُ فِي الْقَرْيَةِ", pronoun: "ـهُ", note: "attached to بَيْت" },
];

/* ── Grammar B: detached pronoun (includes Activity 3) ─────────────────── */

const DETACHED_EXAMPLES = [
  { arabic: "أَنَا أُحِبُّ وَطَنِي", english: "I love my homeland.", note: "أَنَا = I" },
  {
    arabic: "عُثْمَانُ بْنُ طَلْحَةَ هُوَ رَجُلٌ مُكَرَّمٌ",
    english: "Uthman ibn Talhah, he is an honored man.",
    note: "هُوَ = he",
  },
  {
    arabic: "فَاطِمَةُ هِيَ دَارِسَةٌ مُجْتَهِدَةٌ",
    english: "Fatima, she is a hardworking student.",
    note: "هِيَ = she",
  },
];

const DETACHED_PARADIGM = [
  "هُوَ ꞉ هُمَا ꞉ هُمْ",
  "هِيَ ꞉ هُمَا ꞉ هُنَّ",
  "أَنْتَ ꞉ أَنْتُمَا ꞉ أَنْتُمْ",
  "أَنْتِ ꞉ أَنْتُمَا ꞉ أَنْتُنَّ",
  "أَنَا ꞉ نَحْنُ",
];

const DETACHED_MODEL = [
  { sentence: "أَنَا أُحِبُّ وَطَنِي", pronoun: "أَنَا" },
  { sentence: "عُثْمَانُ بْنُ طَلْحَةَ هُوَ رَجُلٌ مُكَرَّمٌ", pronoun: "هُوَ" },
  { sentence: "فَاطِمَةُ هِيَ دَارِسَةٌ مُجْتَهِدَةٌ", pronoun: "هِيَ" },
];

const DISCOVER_EXERCISE = [
  {
    arabic: "نَحْنُ نَحْتَرِمُ الْأُمَّةَ شَارِكْ فِيهِ",
    english: "We respect the nation, participate in it.",
  },
  {
    arabic: "صَدَقْنَا مُسَافِرُونَ إِلَى رَبِّي",
    english: "We are truthful travelers to my Lord.",
  },
];

/* ── Five sentences about Umm Salama ───────────────────────────────────── */

const FIVE_SENTENCES: Pair[] = [
  {
    arabic: "اِسْمُهَا هِنْدُ بِنْتُ أَبِي أُمَيَّةَ.",
    english: "Her name is Hind bint Abi Umayyah.",
  },
  {
    arabic: "هِيَ مِنْ أُمَّهَاتِ الْمُؤْمِنِينَ.",
    english: "She is one of the Mothers of the Believers.",
  },
  {
    arabic: "هِيَ مِنَ السَّابِقِينَ الْأَوَّلِينَ إِلَى الْإِسْلَامِ.",
    english: "She is among the earliest to embrace Islam.",
  },
  {
    arabic: "هَاجَرَتْ مَعَ زَوْجِهَا أَبِي سَلَمَةَ إِلَى الْحَبَشَةِ ثُمَّ إِلَى الْمَدِينَةِ.",
    english: "She migrated with her husband Abu Salamah to Abyssinia (Habashah), then to Madinah.",
  },
  {
    arabic: "كَانَتْ هِجْرَتُهَا إِلَى الْمَدِينَةِ مَأْسَاةً بَالِغَةً فِي تَارِيخِ الْإِسْلَامِ.",
    english: "Her migration to Madinah was a profound/major tragedy in the history of Islam.",
  },
];

/* ── Shared shapes ─────────────────────────────────────────────────────── */

function SectionHeading({ id, arabic, english }: { id: string; arabic: string; english: string }) {
  return (
    <>
      <h2 id={id} className="arabic-body !text-[1.6rem] !font-bold !mt-12 !mb-1 text-foreground">
        {arabic}
      </h2>
      <p dir="ltr" className="translation !mb-6 !font-semibold !text-foreground/80">
        {english}
      </p>
    </>
  );
}

function SubHeading({ arabic, english }: { arabic: string; english: string }) {
  return (
    <>
      <h3 dir="rtl" className="arabic-body !text-[1.3rem] !font-bold !mt-8 !mb-1 text-foreground">
        {arabic}
      </h3>
      <p dir="ltr" className="translation !mb-4 !font-semibold !text-foreground/80">
        {english}
      </p>
    </>
  );
}

/** Arabic line above its ↳-prefixed English translation, muted and inset. */
function PairList({ pairs }: { pairs: Pair[] }) {
  return (
    <div className="space-y-4">
      {pairs.map((pair, i) => (
        <div key={i}>
          <p dir="rtl" className="arabic-body !mb-1 text-foreground">
            {pair.arabic}
          </p>
          <p
            dir="ltr"
            className="translation !mb-0 border-s border-border ps-3 text-[15px] leading-[1.7] text-muted-foreground"
          >
            ↳ {pair.english}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function HalAntiWaheedahPage() {
  return (
    <div dir="rtl">
      {/* ── Opening questions ───────────────────────────────────────────── */}
      <Expandable title="نُكْمِلُ — Answer the Questions" variant="exercise">
        <ExerciseQa
          questions={OPENING_QUESTIONS.map((item) => (
            <span key={item.arabic} dir="rtl" className="arabic-body !text-[1.1rem]">
              {item.arabic}
            </span>
          ))}
          answers={OPENING_QUESTIONS.map((item) => (
            <span key={item.english}>
              <span className="font-semibold">↳ Answer:</span>{" "}
              <span dir="rtl" className="arabic-body !text-[1.1rem] font-semibold">
                {item.english}
              </span>
              <span className="translation mt-0.5 block text-muted-foreground">
                {item.gloss} → {item.back}
              </span>
            </span>
          ))}
          answersHeading="Answer key"
        />
      </Expandable>

      {/* ── The Hijrah narrative (numbered lines + merged paragraph) ────── */}
      <SectionHeading
        id="hijrah"
        arabic="هِجْرَةُ أُمِّ سَلَمَةَ"
        english="The Migration of Umm Salama"
      />
      <ol className="mb-0 list-decimal space-y-6 ps-6">
        {NARRATIVE.map((item, i) => (
          <li key={i} className="space-y-4">
            <PairList pairs={item} />
          </li>
        ))}
      </ol>

      {/* ── Activity 1 ──────────────────────────────────────────────────── */}
      <SectionHeading id="activity-1" arabic="اقْرَأِ الْعِبَارَةَ وَأَجِبْ" english="Activity 1 — Read the phrase and answer" />
      <Callout type="note" title="الْعِبَارَةُ · The phrase">
        <p dir="rtl" className="arabic-body !mb-1 !text-[1.1rem] font-semibold">
          {ACTIVITY_ONE.quote}
        </p>
        <p dir="ltr" className="translation !mb-0 text-muted-foreground">
          {ACTIVITY_ONE.quoteEn}
        </p>
      </Callout>
      <Expandable title="Activity 1 — اِجْبْ عَنِ الْأَسْئِلَةِ" variant="exercise">
        <ExerciseQa
          questions={ACTIVITY_ONE.items.map((item) => (
            <span key={item.question}>
              <span dir="rtl" className="arabic-body block !text-[1.05rem]">
                {item.question}
              </span>
              <span dir="ltr" className="translation block text-muted-foreground">
                {item.questionEn}
              </span>
            </span>
          ))}
          answers={ACTIVITY_ONE.items.map((item) => (
            <span key={item.answer}>
              <span dir="rtl" className="arabic-body block !text-[1.05rem]">
                <span className="font-semibold">↳ Answer:</span> {item.answer}
              </span>
              <span dir="ltr" className="translation block text-muted-foreground">
                {item.answerEn}
              </span>
            </span>
          ))}
          answersHeading="Answer key"
        />
      </Expandable>

      {/* ── Activity 2 ──────────────────────────────────────────────────── */}
      <SectionHeading id="activity-2" arabic="ارْبِطْ بِالسِّيَاقِ" english="Activity 2 — Connect with context" />
      <Expandable title="Activity 2 — اِرْبِتْ بِالسِّيَاقِ" variant="exercise">
        <p dir="rtl" className="arabic-body !mb-1 !text-[1.1rem] font-semibold">
          {ACTIVITY_TWO.quote}
        </p>
        <p dir="ltr" className="translation !mb-5 text-muted-foreground">
          {ACTIVITY_TWO.quoteEn}
        </p>
        <div className="border-t border-border pt-4">
          <PairList pairs={ACTIVITY_TWO.answer} />
        </div>
      </Expandable>

      {/* ── Grammar: pronouns (Activity 3 merged in) ────────────────────── */}
      <SectionHeading id="pronouns" arabic="الضَّمَائِرُ" english="Pronouns" />

      <SubHeading arabic="الضَّمِيرُ الْمُتَّصِلُ" english="A. Attached Pronoun" />
      <TableCard
        title="أَمْثِلَةُ الضَّمِيرِ الْمُتَّصِلِ · Attached Pronoun Examples"
        headers={["الْجُمْلَةُ · Sentence", "English", "الضَّمِيرُ · Pronoun note"]}
        rows={ATTACHED_EXAMPLES.map((item) => ({
          cells: [
            <span key="a" dir="rtl" className="arabic-body !text-[1.05rem] font-semibold">
              {item.arabic}
            </span>,
            item.english,
            item.note,
          ],
        }))}
      />
      <Callout type="note" title="كَتَبَ / كَتَبَتْ">
        <ul className="mb-0 list-disc space-y-1 ps-5">
          <li>
            <span dir="rtl" className="arabic-body font-semibold">كَتَبَ</span> — Hidden pronoun (&ldquo;He wrote&rdquo;)
          </li>
          <li>
            <span dir="rtl" className="arabic-body font-semibold">كَتَبَتْ</span> — Attached pronoun (&ldquo;She wrote&rdquo;)
          </li>
        </ul>
      </Callout>
      <Expandable title="مَثِيلُ الْأَسْئِلَةِ — Model Question (Attached)" variant="exercise">
        <p dir="rtl" className="arabic-body !mb-2 !text-[1.05rem] font-semibold">
          اِكْتَشِفِ الضَّمَائِرَ الْمُتَّصِلَةَ مِنَ الْجُمَلِ الْآتِيَةِ
        </p>
        <p dir="ltr" className="translation !mb-5 text-muted-foreground">
          Identify the attached pronouns in the following sentences
        </p>
        <ExerciseQa
          questions={ATTACHED_MODEL.map((item) => (
            <span key={item.sentence} dir="rtl" className="arabic-body">
              {item.sentence}
            </span>
          ))}
          answers={ATTACHED_MODEL.map((item) => (
            <span key={item.pronoun}>
              <span dir="rtl" className="arabic-body font-semibold">
                {item.pronoun}
              </span>{" "}
              <span className="translation text-muted-foreground">({item.note})</span>
            </span>
          ))}
          answersHeading="Answer key"
        />
      </Expandable>

      <SubHeading arabic="الضَّمِيرُ الْمُنْفَصِلُ" english="B. Detached / Independent Pronoun" />
      <TableCard
        title="أَمْثِلَةُ الضَّمِيرِ الْمُنْفَصِلِ · Detached Pronoun Examples"
        headers={["الْجُمْلَةُ · Sentence", "English", "الضَّمِيرُ · Pronoun note"]}
        rows={DETACHED_EXAMPLES.map((item) => ({
          cells: [
            <span key="a" dir="rtl" className="arabic-body !text-[1.05rem] font-semibold">
              {item.arabic}
            </span>,
            item.english,
            item.note,
          ],
        }))}
      />
      <TableCard
        title="الضَّمَائِرُ الْمُنْفَصِلَةُ · Detached Pronouns"
        headers={["الضَّمَائِرُ · Forms"]}
        rows={DETACHED_PARADIGM.map((line) => ({
          cells: [
            <span key={line} dir="rtl" className="arabic-body !text-[1.1rem] font-semibold">
              {line}
            </span>,
          ],
        }))}
      />
      <Expandable title="مَثِيلُ الْأَسْئِلَةِ — Model Question (Detached)" variant="exercise">
        <p dir="rtl" className="arabic-body !mb-2 !text-[1.05rem] font-semibold">
          اِكْتَشِفِ الضَّمَائِرَ الْمُنْفَصِلَةَ مِنَ الْجُمَلِ الْآتِيَةِ
        </p>
        <p dir="ltr" className="translation !mb-5 text-muted-foreground">
          Identify the detached pronouns in the following sentences
        </p>
        <ExerciseQa
          questions={DETACHED_MODEL.map((item) => (
            <span key={item.sentence} dir="rtl" className="arabic-body">
              {item.sentence}
            </span>
          ))}
          answers={DETACHED_MODEL.map((item) => (
            <span key={item.pronoun} dir="rtl" className="arabic-body font-semibold">
              {item.pronoun}
            </span>
          ))}
          answersHeading="Answer key"
        />
      </Expandable>

      <Expandable
        title="اكْتَشِفِ الضَّمِيرَ الْمُنْفَصِلَ — Identify the Detached Pronoun"
        variant="exercise"
      >
        <p dir="rtl" className="arabic-body !mb-2 !text-[1.05rem] font-semibold">
          اكْتَشِفْ الضَّمِيرَ الْمُنْفَصِلَ
        </p>
        <p dir="ltr" className="translation !mb-5 text-muted-foreground">
          Identify the detached pronoun
        </p>
        <ExerciseQa
          questions={DISCOVER_EXERCISE.map((item) => (
            <span key={item.arabic}>
              <span dir="rtl" className="arabic-body block !text-[1.05rem]">
                {item.arabic}
              </span>
              <span dir="ltr" className="translation block text-muted-foreground">
                {item.english}
              </span>
            </span>
          ))}
        />
      </Expandable>

      {/* ── Five sentences about Umm Salama ─────────────────────────────── */}
      <SectionHeading
        id="five-sentences"
        arabic="خَمْسُ جُمَلٍ عَنْ أُمِّ سَلَمَةَ"
        english="Five Sentences about Umm Salama"
      />
      <Expandable title="خَمْسُ جُمَلٍ عَنْ أُمِّ سَلَمَةَ" variant="example">
        <PairList pairs={FIVE_SENTENCES} />
      </Expandable>

      {/* ── Key personalities and terms ─────────────────────────────────── */}
      <Callout type="important" title="Key Personalities & Terms">
        <ul className="mb-0 list-disc space-y-3 ps-5">
          <li>
            <strong>
              <Highlight>Umm Salamah (Hind bint Abī Umayyah)</Highlight>
            </strong>{" "}
            — Known as the daughter of زَادُ الرَّكْبِ (Zād al-Rakb — &ldquo;Provision of the Riders&rdquo;) because her father generously supplied food for all fellow travelers whenever he journeyed.
          </li>
          <li>
            <strong>
              <Highlight>Uthman ibn Talhah</Highlight>
            </strong>{" "}
            — The noble companion who escorted Umm Salamah safely to Medina.
          </li>
          <li>
            <strong>
              <Highlight>Tribal Factions</Highlight>
            </strong>{" "}
            — Banū al-Mughīrah (Umm Salamah&rsquo;s clan) vs. Banū &rsquo;Abd al-Asad (Abu Salamah&rsquo;s clan).
          </li>
        </ul>
      </Callout>
    </div>
  );
}
