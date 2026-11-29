import { ExerciseQa } from "@/components/content/ExerciseQa";
import { Expandable } from "@/components/content/Expandable";
import { Highlight } from "@/components/content/Highlight";
import { PocketGrid, type PocketItem } from "@/components/content/PocketGrid";
import { TableCard } from "@/components/content/data/TableCard";

/**
 * Chapter 11 — لَا تَقْتُلُوا أَنْفُسَكُمْ / La Taqtulu Anfusakum
 * Unit 4: إِلَى شَاطِئِ الْأَمَانِي (To the Shore of Hopes)
 *
 * All text supplied by the user (Arabic + English). Harakat added where the
 * note omitted them; wording and the ↳ translation prefix are preserved.
 */

/* ── 1. Fill in the blanks ─────────────────────────────────────────────── */

const FILL_BLANKS = [
  {
    question: "إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ ............... مِنْ عَمَلِ الشَّيْطَانِ",
    answer: "رِجْسٌ",
    gloss: "(filth / abomination)",
    translation:
      "Verily, intoxicants (alcohol) and gambling are an abomination of Satan's handiwork.",
  },
  {
    question: "كُلُّ مُسْكِرٍ ...............",
    answer: "حَرَامٌ",
    gloss: "(forbidden)",
    translation: "Every intoxicant is forbidden.",
  },
  {
    question: "لَيْسَتِ الْخَمْرُ دَوَاءً بَلْ ...............",
    answer: "دَاءٌ",
    gloss: "(disease / sickness)",
    translation: "Alcohol is not a medicine/cure, rather it is a disease.",
  },
];

/* ── 2. Essay helper pockets ───────────────────────────────────────────── */

type Pair = { arabic: string; english: string };

const ESSAY_POCKETS: PocketItem[] = [
  {
    id: "smoking",
    icon: "🚬",
    label: "التَّدْخِينُ · Smoking",
    note: "4 writing lines",
    content: (
      <PairList
        pairs={[
          {
            arabic:
              "التَّدْخِينُ أَكْبَرُ آفَةٍ فِي كُلِّ زَمَانٍ وَمَكَانٍ لِأَنَّهُ كُلَّنَا مُصَابُونَ التَّدْخِينِ السَّلْبِيِّ",
            english:
              "Smoking is the greatest danger in every time and place because we are all affected by passive smoking.",
          },
          {
            arabic: "التَّدْخِينُ يُسَبِّبُ لِصَوْتٍ مُفَاجِئٍ",
            english: "Smoking causes a sudden voice [change/loss].",
          },
          {
            arabic:
              "وَكَذَلِكَ يُسَبِّبُ لِأَمْرَاضٍ كَثِيرَةٍ مِثْلَ السَّرَطَانِ وَأَمْرَاضِ الرِّئَوِيَّةِ وَالْقَلْبِيَّةِ وَضَغْطِ الدَّمِ وَغَيْرِهَا",
            english:
              "Likewise, it causes many diseases such as cancer, lung and cardiac diseases, blood pressure, and others.",
          },
          {
            arabic: "يُسَبِّبُ لِانْخِفَاضٍ فِي أَحْوَالِ الْمَالِيَّةِ",
            english: "It causes a collapse/decline in financial condition.",
          },
        ]}
      />
    ),
  },
  {
    id: "liquor",
    icon: "🍷",
    label: "شُرْبُ الْخَمْرِ · Liquor Consumption",
    note: "5 writing lines",
    content: (
      <PairList
        pairs={[
          {
            arabic:
              "إِنَّمَا الْخَمْرُ وَالْمَيْسِرُ رِجْسٌ مِنْ عَمَلِ (الشَّيْطَانِ) فَاجْتَنِبُوهُ",
            english:
              "Intoxicants and gambling are only defilement/temptation from the work of Satan, so avoid them.",
          },
          { arabic: "كُلُّ مُسْكِرٍ حَرَامٌ", english: "Every intoxicant is prohibited." },
          {
            arabic: "الْخَمْرُ أُمُّ الْخَبَائِثِ",
            english: "Alcohol is the mother of all evils.",
          },
          {
            arabic: "لَعَنَ اللَّهُ الشَّرَّابَ وَالسَّاقِيَهَا وَكُلَّ مَنْ يَتَعَلَّقُ بِهَا",
            english: "Allah curses the drinker, the one who serves it, and everyone connected to it.",
          },
          {
            arabic: "لَمْ يُقْبَلْ (اللَّهُ) مِنْهُ صَلَاةً ٤٠ يَوْمًا",
            english: "Allah does not accept prayer from them for 40 days.",
          },
        ]}
      />
    ),
  },
  {
    id: "drug-harms",
    icon: "💊",
    label: "أَضْرَارُ الْمُخَدِّرَاتِ · Harms of Drugs",
    note: "3 writing lines",
    content: (
      <PairList
        pairs={[
          {
            arabic: "يَنْصَرِفُ عَنْ عِبَادَةِ اللَّهِ وَذِكْرِهِ",
            english: "It diverts one from the worship and remembrance of Allah.",
          },
          {
            arabic: "تُهَدِّدُ صِحَّةَ الْإِنْسَانِ مُبَاشَرَةً",
            english: "It directly threatens human health.",
          },
          {
            arabic: "تَفْتَحُ أَمَامَنَا أَبْوَابًا إِلَى عَالَمٍ ...",
            english: "It opens doors before us to a world of... (incomplete line)",
          },
        ]}
      />
    ),
  },
];

/* ── 2. Paragraph: effect of drugs on society ──────────────────────────── */

const SOCIETY_PARAGRAPH: Pair[] = [
  {
    arabic:
      "الْمُخَدِّرَاتُ مِنْ أَكْبَرِ الْآفَاتِ الَّتِي يُعَانِي مِنْهَا كُلُّ مُجْتَمَعٍ خُصُوصًا جِيلُنَا الْجَدِيدُ.",
    english:
      "Drugs/narcotics are among the greatest scourges/afflictions that every society suffers from, especially our new generation.",
  },
  {
    arabic:
      "وَلِلْمُخَدِّرَاتِ أَضْرَارٌ لَا تُحْصَى مِثْلَ الْأَضْرَارِ الدِّينِيَّةِ وَالنَّفْسِيَّةِ وَالْإِقْتِصَادِيَّةِ وَالْإِجْتِمَاعِيَّةِ.",
    english:
      "And narcotics have countless harms, such as religious, psychological, economic, and social harms.",
  },
  {
    arabic:
      "إِذَا تَنَاوَلَ الْمَرْءُ الْمُخَدِّرَاتِ تُفْقِدُ بِهِ الْمَرْءُ قُوَّتَهُ الْجِسْمِيَّةَ وَالنَّفْسِيَّةَ حَتَّى يُهْمِلَ مِنْ وَاجِبَاتِهِ تُجَاهَ الْأُسْرَةِ وَالْمُجْتَمَعِ.",
    english:
      "When a person consumes drugs, they cause the person to lose their physical and mental strength until they neglect their duties toward family and society.",
  },
  {
    arabic:
      "تُوَاجِهُ الْأُسْرَةُ بِهَا مَشَاكِلَ عَدِيدَةً مِثْلَ تَشَرُّدِ أَفْرَادِ الْأُسْرَةِ وَانْحِرَافِ الصِّغَارِ.",
    english:
      "The family faces many problems because of them, such as family members going astray/becoming displaced and the delinquency/deviation of the young.",
  },
  {
    arabic:
      "يَقَعُ فِي الْجَرَائِمِ وَيَرْتَكِبُ الْآثَامَ حَتَّى يَكُونَ ثِقَلًا لِلْمُجْتَمَعِ أَوْ يَكُونَ أَسِيرًا لِلْأَمْرَاضِ الْمُخْتَلِفَةِ، فَتُنْفِقُ الْحُكُومَةُ عَلَى السُّجُونِ وَالْمُسْتَشْفَيَاتِ.",
    english:
      "They fall into crimes and commit sins until they become a burden on society or a prisoner to various illnesses, so the government spends on prisons and hospitals.",
  },
  {
    arabic: "وَبِهَذِهِ الْأَسْبَابِ حُرِّمَتِ الْمُخَدِّرَاتُ فِي الْإِسْلَامِ.",
    english: "And for these reasons, narcotics are prohibited in Islam.",
  },
];

/* ── 3. English → Arabic: Children's Day ───────────────────────────────── */

const CHILDRENS_DAY = [
  {
    english: "Jawaharlal Nehru was born on November 14, 1889 at Allahabad.",
    arabic:
      "وُلِدَ السَّيِّدُ جَوَاهِر لَالْ نِهْرُو فِي شَهْرِ ١٤ نُوفَمْبَر سَنَةَ ١٨٨٩ بِأَلَّهَ آبَادَ.",
  },
  {
    english: "His birthday is celebrated as Children's day.",
    arabic: "يُحْتَفَلُ مِيلَادُهُ عِيدًا لِلْأَطْفَالِ.",
  },
  {
    english: "It is a National Festival of India.",
    arabic: "هَذَا احْتِفَالٌ وَطَنِيٌّ لِلْهِنْدِ.",
  },
  {
    english: "Special programmes and competitions are organized in school in connection with this day.",
    arabic:
      "تُعْقَدُ الْبَرَامِجُ الْخَاصَّةُ وَالْمُسَابَقَاتُ فِي الْمَدَارِسِ بِالنِّسْبَةِ لِهَذَا الْيَوْمِ.",
  },
  {
    english: "It was Nehru who fulfilled a long cherished dream of providing free education to children.",
    arabic:
      "وَنِهْرُو هُوَ الَّذِي حَقَّقَ أَحْلَامَهُ الْمَنْشُودَةَ لِتَقْدِيمِ التَّعْلِيمِ الْمَجَّانِيِّ لِلتَّلَامِيذِ.",
  },
];

/* ── 4. Grammar: states of the present-tense verb ──────────────────────── */

const VERB_MOOD_RULES = [
  {
    moodArabic: "الْمُضَارِعُ الْمَرْفُوعُ",
    moodEnglish: "Indicative",
    caseWord: "مَرْفُوع",
    rule: "الْفِعْلُ الْمُضَارِعُ الْخَالِي مِنَ النَّوَاصِبِ وَالْجَوَازِمِ",
    detail: "free from both accusative and jussive particles",
  },
  {
    moodArabic: "نَوَاصِبُ الْفِعْلِ الْمُضَارِعِ",
    moodEnglish: "Accusative particles",
    caseWord: "مَنْصُوب",
    rule: "أَنْ ، لَنْ ، كَيْ ، إِذَنْ",
    detail: null,
  },
  {
    moodArabic: "جَوَازِمُ الْفِعْلِ الْمُضَارِعِ",
    moodEnglish: "Jussive particles",
    caseWord: "مَجْزُوم",
    rule: "إِنْ ، لَمَّا ، لَمْ ، لِـ لِلْأَمْرِ ، لَا لِلنَّهْيِ",
    detail: null,
  },
];

const INDICATIVE_EXAMPLES = [
  { arabic: "أَقْرَأُ الْجَرِيدَةَ كُلَّ يَوْمٍ", english: "I read the newspaper every day." },
  {
    arabic: "يَذْهَبُ سَالِمٌ إِلَى الْمَدْرَسَةِ",
    english: "Salim goes to school.",
  },
  {
    arabic: "الطُّلَّابُ يَلْعَبُونَ فِي الْمَيْدَانِ",
    english: "The students play in the playground.",
  },
];

const ACCUSATIVE_EXAMPLES = [
  {
    arabic: "أُرِيدُ أَنْ أَقْرَأَ الْقُرْآنَ",
    english: "I want to read the Quran.",
    trigger: "after أَنْ",
  },
  {
    arabic: "لَنْ يَكْذِبَ مُؤْمِنٌ",
    english: "A believer will never lie.",
    trigger: "after لَنْ",
  },
  {
    arabic: "يَذْهَبُ سَالِمٌ إِلَى الْمَدْرَسَةِ كَيْ يَدْرُسَ",
    english: "Salim goes to school in order to study.",
    trigger: "after كَيْ",
  },
];

const JUSSIVE_EXAMPLES = [
  {
    arabic: "لَمْ أَقْرَأِ الْجَرِيدَةَ",
    english: "I did not read the newspaper.",
    trigger: "after لَمْ",
  },
  {
    arabic: "إِنْ تَدْرُسْ جَيِّدًا تَفُزْ",
    english: "If you study well, you will succeed.",
    trigger: "conditional إِنْ",
  },
  {
    arabic: "لَا تَكْذِبْ أَبَدًا",
    english: "Never lie.",
    trigger: "prohibitive لَا",
  },
];

/* ── 5. Arabic → English: George learning Arabic ───────────────────────── */

const GEORGE = [
  {
    arabic:
      "لِي صَدِيقٌ ، اسْمُهُ جُورْج وَهُوَ لَمْ يَدْرُسِ الْعَرَبِيَّةَ قَطُّ، لَكِنَّهُ الْآنَ يُرِيدُ أَنْ يَزُورَ أُمَّهُ الَّتِي فِي الْخَلِيجِ حَيْثُ تَعْمَلُ مُمَرِّضَةً فِي الْمُسْتَشْفَى الْمَرْكَزِيِّ الْحُكُومِيِّ فِي دَوْلَةِ الْكُوَيْتِ،",
    english:
      "I have a friend, his name is George, and he has never studied Arabic at all, but now he wants to visit his mother who is in the Gulf, where she works as a nurse in the Central Government Hospital in the State of Kuwait.",
  },
  {
    arabic:
      "لِذَا قَالَ لِي: يَا صَدِيقِي الْعَزِيزَ، أَنَا آسِفٌ جِدًّا ، لَمْ أَدْرُسِ الْعَرَبِيَّةَ حَتَّى الْآنَ، أُرِيدُ زِيَارَةَ الْكُوَيْتِ، هَلْ تُسَاعِدُنِي عَلَى تَعَلُّمِ اللُّغَةِ الْعَرَبِيَّةِ ؟ هَلْ أَسْتَطِيعُ أَنْ أَدْرُسَهَا فِي وَقْتٍ قَصِيرٍ ؟ هَلْ هِيَ لُغَةٌ سَهْلَةٌ أَمْ صَعْبَةٌ ؟",
    english:
      `So he said to me: "My dear friend, I am very sorry; I have not studied Arabic until now. I want to visit Kuwait. Will you help me learn the Arabic language? Can I study it in a short time? Is it an easy or difficult language?"`,
  },
  {
    arabic: "قُلْتُ لَهُ : يَا حَبِيبِي، لَا تَخَفْ، إِنَّهَا أَيْسَرُ اللُّغَاتِ، أَنَا أُسَاعِدُكَ.",
    english: `I told him: "Oh my dear, do not be afraid; it is the easiest of languages. I will help you."`,
  },
];

/* ── 6. Anti-drug awareness campaign ───────────────────────────────────── */

const POSTERS = [
  {
    arabic: "التَّدْخِينُ مَدْخَلٌ أَوَّلُ إِلَى عَالَمِ الْمُخَدِّرَاتِ",
    english: "Smoking is the first gateway to the world of drugs.",
  },
  { arabic: "التَّدْخِينُ يُسَبِّبُ السَّرَطَانَ", english: "Smoking causes cancer." },
  {
    arabic: "السَّرَطَانُ صَدِيقُكَ الْفَتَّاكُ",
    english: `Cancer is your deadly "friend."`,
  },
  {
    arabic: "الْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ",
    english: "A sound mind in a sound body.",
  },
  {
    arabic: "الْمُخَدِّرَاتُ تَجْلِبُ النَّدَامَةَ",
    english: "Drugs bring regret.",
  },
  { arabic: "كُلُّ مُسْكِرٍ حَرَامٌ", english: "Every intoxicant is forbidden." },
  {
    arabic: "الْخَمْرُ أُمُّ الْخَبَائِثِ",
    english: "Alcohol is the mother of all evils/abominations.",
  },
];

const SLOGANS = [
  {
    arabic: "اجْتَنِبُوا الْخَمْرَ وَالْمُخَدِّرَاتِ",
    english: "Avoid alcohol and drugs.",
  },
  {
    arabic: "احْفَظْ صِحَّتَكَ وَصِحَّةَ مَنْ حَوْلَكَ",
    english: "Protect your health and the health of those around you.",
  },
  {
    arabic: "احْذَرْ عَنْ رِفَاقِ السُّوءِ",
    english: "Beware of bad companions.",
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

/** Arabic line above its ↳-prefixed English translation, muted and inset. */
function PairList({ pairs, label }: { pairs: Pair[]; label?: string }) {
  return (
    <div className="space-y-5">
      {pairs.map((pair, i) => (
        <div key={i}>
          <p dir="rtl" className="arabic-body !mb-1 text-foreground">
            {pair.arabic}
          </p>
          <p
            dir="ltr"
            className="translation !mb-0 border-s border-border ps-3 text-[15px] leading-[1.7] text-muted-foreground"
          >
            ↳ {label && <span className="font-semibold">{label}:</span>} {pair.english}
          </p>
        </div>
      ))}
    </div>
  );
}

function CampaignTable({ title, rows }: { title: string; rows: Pair[] }) {
  return (
    <TableCard
      title={title}
      headers={["الْعِبَارَةُ · Arabic", "الْمَعْنَى · English"]}
      rows={rows.map((row) => ({
        cells: [
          <span key="a" dir="rtl" className="arabic-body !text-[1.1rem] font-semibold">
            {row.arabic}
          </span>,
          row.english,
        ],
      }))}
    />
  );
}

export default function LaTaqtuluAnfusakumPage() {
  return (
    <div dir="rtl">
      {/* ── 1. Fill in the blanks ───────────────────────────────────────── */}
      <SectionHeading id="fill-blanks" arabic="نُكْمِلُ" english="Fill in the Blanks" />
      <Expandable title="نُكْمِلُ — Fill in the Blanks" variant="exercise">
        <ExerciseQa
          questions={FILL_BLANKS.map((item) => (
            <span key={item.question} dir="rtl" className="arabic-body !text-[1.1rem]">
              {item.question}
            </span>
          ))}
          answers={FILL_BLANKS.map((item) => (
            <span key={item.answer}>
              <span className="font-semibold">↳ Answer:</span>{" "}
              <span dir="rtl" className="arabic-body !text-[1.1rem] font-semibold">
                {item.answer}
              </span>
              <span className="translation mt-0.5 block text-muted-foreground">
                {item.gloss} → {item.translation}
              </span>
            </span>
          ))}
          answersHeading="Answer key"
        />
      </Expandable>

      {/* ── 2. Essay helper lines ───────────────────────────────────────── */}
      <h2
        id="essay-helpers"
        dir="ltr"
        className="!text-[1.6rem] !font-bold !mt-12 !mb-1 !text-left text-foreground"
      >
        Essay Helper Lines
      </h2>
      <p dir="ltr" className="translation !mb-4 !font-semibold !text-foreground/80">
        Three topics — one set of writing lines each
      </p>
      <PocketGrid items={ESSAY_POCKETS} title="Essay helper lines" columns={2} />

      {/* ── 3. Paragraph: drugs in society ──────────────────────────────── */}
      <SectionHeading
        id="drugs-in-society"
        arabic="أَثَرُ الْمُخَدِّرَاتِ فِي الْمُجْتَمَعِ"
        english="Effect of Narcotics / Drugs on Society"
      />
      <Expandable
        title="أَثَرُ الْمُخَدِّرَاتِ فِي الْمُجْتَمَعِ — Model Paragraph"
        variant="example"
      >
        <PairList pairs={SOCIETY_PARAGRAPH} />
      </Expandable>

      {/* ── 4. English → Arabic translation ────────────────────────────── */}
      <SectionHeading
        id="childrens-day"
        arabic="عِيدُ الْأَطْفَالِ"
        english="English → Arabic Translation: Children's Day"
      />
      <Expandable title="English → Arabic — Children's Day" variant="exercise">
        <ExerciseQa
          questions={CHILDRENS_DAY.map((item) => (
            <span dir="ltr" key={item.english}>
              {item.english}
            </span>
          ))}
          answers={CHILDRENS_DAY.map((item) => (
            <span key={item.arabic}>
              <span className="font-semibold">↳ Arabic:</span>{" "}
              <span dir="rtl" className="arabic-body !text-[1.05rem]">
                {item.arabic}
              </span>
            </span>
          ))}
          answersHeading="Answer key"
        />
      </Expandable>

      {/* ── 5. Grammar: states of the present-tense verb ────────────────── */}
      <SectionHeading
        id="verb-moods"
        arabic="أَحْوَالُ الْفِعْلِ الْمُضَارِعِ"
        english="Verb Moods / States of الْفِعْلِ الْمُضَارِعِ (Present Tense Verb)"
      />
      <TableCard
        title="النَّوَاصِبُ وَالْجَوَازِمُ — Rules"
        headers={["الْقَاعِدَةُ · Rule", "النَّوَاصِبُ / الشَّرْطُ · Particles / Condition"]}
        rows={VERB_MOOD_RULES.map((row) => ({
          cells: [
            <span key="m">
              <span dir="rtl" className="arabic-body block !text-[1.05rem] font-semibold">
                {row.moodArabic}
              </span>
              <span dir="ltr" className="translation block text-muted-foreground">
                ({row.moodEnglish} → <Highlight>{row.caseWord}</Highlight>)
              </span>
            </span>,
            <span key="r">
              <span dir="rtl" className="arabic-body block !text-[1.05rem]">
                {row.rule}
              </span>
              {row.detail && (
                <span dir="ltr" className="translation block text-muted-foreground">
                  ({row.detail})
                </span>
              )}
            </span>,
          ],
        }))}
      />

      <Expandable title="Examples Breakdown — أَمْثِلَةٌ مُفَصَّلَةٌ" variant="example">
        <TableCard
          title="الْمُضَارِعُ الْمَرْفُوعُ · Indicative"
          headers={["Arabic", "English"]}
          rows={INDICATIVE_EXAMPLES.map((item) => ({
            cells: [
              <span key="a" dir="rtl" className="arabic-body !text-[1.05rem] font-semibold">
                {item.arabic}
              </span>,
              item.english,
            ],
          }))}
        />
        <TableCard
          title="الْفِعْلُ الْمَنْصُوبُ · Subjunctive / Accusative"
          headers={["Arabic", "English", "Particle"]}
          rows={ACCUSATIVE_EXAMPLES.map((item) => ({
            cells: [
              <span key="a" dir="rtl" className="arabic-body !text-[1.05rem] font-semibold">
                {item.arabic}
              </span>,
              item.english,
              item.trigger,
            ],
          }))}
        />
        <TableCard
          title="الْفِعْلُ الْمَجْزُومُ · Jussive"
          headers={["Arabic", "English", "Particle"]}
          rows={JUSSIVE_EXAMPLES.map((item) => ({
            cells: [
              <span key="a" dir="rtl" className="arabic-body !text-[1.05rem] font-semibold">
                {item.arabic}
              </span>,
              item.english,
              item.trigger,
            ],
          }))}
        />
      </Expandable>

      {/* ── 6. Arabic → English translation ────────────────────────────── */}
      <SectionHeading
        id="george-learning-arabic"
        arabic="جُورْج وَتَعَلُّمُ الْعَرَبِيَّةِ"
        english="Arabic → English Translation: George Learning Arabic"
      />
      <Expandable title="Arabic → English — George Learning Arabic" variant="example">
        <PairList pairs={GEORGE} label="English" />
      </Expandable>

      {/* ── 7. Anti-drug awareness campaign ────────────────────────────── */}
      <SectionHeading
        id="awareness-campaign"
        arabic="الْيَوْمُ الْعَالَمِيُّ لِمُكَافَحَةِ الْمُخَدِّرَاتِ"
        english="Anti-Drug Awareness Campaign"
      />
      <h3 dir="rtl" className="arabic-body !text-[1.25rem] !font-bold !mt-10 !mb-1 text-foreground">
        الدِّعَايَاتُ (Advertisements / Posters)
      </h3>
      <CampaignTable title="دِعَايَاتُ الْحَمْلَةِ · Campaign Posters" rows={POSTERS} />

      <h3 dir="rtl" className="arabic-body !text-[1.25rem] !font-bold !mt-10 !mb-1 text-foreground">
        الْهُتَافَاتُ (Slogans / Chants)
      </h3>
      <CampaignTable title="هُتَافَاتُ الْحَمْلَةِ · Campaign Slogans" rows={SLOGANS} />
    </div>
  );
}
