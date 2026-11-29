import { BilingualParagraph } from "@/components/content/BilingualParagraph";
import { Callout } from "@/components/content/Callout";
import { Comparison } from "@/components/content/Comparison";
import { Highlight } from "@/components/content/Highlight";
import { PocketGrid, type PocketItem } from "@/components/content/PocketGrid";
import { TableCard } from "@/components/content/data/TableCard";

/**
 * Chapter 12 — وَصِيَّةٌ مِنَ الوَدُودِ / Wasiyyah min al-Wadud
 * Unit 4: إِلَى شَاطِئِ الْأَمَانِي (To the Shore of Hopes)
 *
 * All text supplied by the user (Arabic, transliteration and English glosses).
 */

type NotebookItem = {
  arabic: string;
  english: string;
  details?: { arabic: string; english: string }[];
};

const DO_NOTES: NotebookItem[] = [
  { arabic: "الإِحْسَانُ إِلَى الْوَالِدَيْنِ", english: "Be dutiful towards your parents." },
  {
    arabic: "أَوْفُوا الْكَيْلَ وَالْمِيزَانَ بِالْقِسْطِ",
    english: "Fill up the measuring jar and weight with justice.",
  },
  { arabic: "الْعَدْلُ فِي الْقَوْلِ وَالْقَضَاءِ", english: "Be just in your words and judgement." },
  { arabic: "إِيفَاءُ الْعَهْدِ", english: "Fulfilment of promise and agreement." },
];

const DONT_NOTES: NotebookItem[] = [
  { arabic: "لَا تُشْرِكُوا بِاللَّهِ", english: "Don't make partner to allah" },
  {
    arabic: "لَا تَقْتُلُوا أَوْلَادَكُمْ مِنْ إِمْلَاقٍ",
    english: "Don't kill your children facing poverty.",
  },
  {
    arabic: "لَا تَقْرَبُوا الْفَوَاحِشَ",
    english: "Don't approach ugly deads",
    details: [
      { arabic: "الزِّنَى", english: "adultery" },
      { arabic: "قَذْفُ الْمُحْصَنَاتِ", english: "defame chasty women" },
    ],
  },
  { arabic: "لَا تَقْرَبُوا مَالَ الْيَتِيمِ", english: "Don't approach orphan's property" },
  {
    arabic: "لَا تَقْتُلُوا النَّفْسَ إِلَّا بِالْحَقِّ",
    english: "Don't kill anyone without rights.",
    details: [
      { arabic: "الْقِصَاصُ", english: "Revenge" },
      { arabic: "الْقِتَالُ", english: "war" },
      { arabic: "الْجَرَائِمُ", english: "Crimes" },
    ],
  },
];

const QURANIC_PRECEPTS = [
  {
    command: "وَبِالْوَالِدَيْنِ إِحْسَانًا",
    commandEn: "Be dutiful and kind to parents",
    prohibition: "أَلَّا تُشْرِكُوا بِهِ شَيْئًا",
    prohibitionEn: "Do not associate partners with Allah / Polytheism",
  },
  {
    command: "وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ وَالْمِسْكِينَ وَابْنَ السَّبِيلِ",
    commandEn: "Give relatives, the needy, and the traveler their rights",
    prohibition: "وَلَا تَقْتُلُوا أَوْلَادَكُم مِّنْ إِمْلَاقٍ",
    prohibitionEn: "Do not kill your children out of poverty",
  },
  {
    command: "وَأَوْفُوا الْكَيْلَ وَالْمِيزَانَ بِالْقِسْطِ",
    commandEn: "Give full measure and weight with justice",
    prohibition: "وَلَا تَقْرَبُوا الْفَوَاحِشَ مَا ظَهَرَ مِنْهَا وَمَا بَطَنَ",
    prohibitionEn: "Do not approach immoral acts, open or secret",
  },
  {
    command: "وَإِذَا قُلْتُمْ فَاعْدِلُوا وَلَوْ كَانَ ذَا قُرْبَىٰ",
    commandEn: "When you speak/testify, be just, even to relatives",
    prohibition: "وَلَا تَقْتُلُوا النَّفْسَ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ",
    prohibitionEn: "Do not take an innocent life forbidden by Allah",
  },
  {
    command: "وَبِعَهْدِ اللَّهِ أَوْفُوا / وَأَوْفُوا بِالْعَهْدِ",
    commandEn: "Fulfill the covenant of Allah and honor promises",
    prohibition: "وَلَا تَقْرَبُوا مَالَ الْيَتِيمِ إِلَّا بِالَّتِي هِيَ أَحْسَنُ",
    prohibitionEn: "Do not consume an orphan's property unjustly",
  },
  {
    command: "—",
    commandEn: "—",
    prohibition: "وَلَا تُبَذِّرْ تَبْذِيرًا",
    prohibitionEn: "Do not waste wealth extravagantly",
  },
];

const DESTRUCTIVE_SINS = [
  {
    arabic: "الشِّرْكُ بِاللَّهِ",
    translit: "Ash-Shirku billāh",
    meaning: "Associating partners with Allah / Polytheism",
  },
  { arabic: "السِّحْرُ", translit: "As-Siḥr", meaning: "Practicing magic or sorcery" },
  {
    arabic: "قَتْلُ النَّفْسِ الَّتِي حَرَّمَ اللَّهُ إِلَّا بِالْحَقِّ",
    translit: "Qatlu an-nafsi allatī ḥarramallāhu illā bil-ḥaqq",
    meaning: "Unlawful taking of an innocent human life",
  },
  { arabic: "أَكْلُ الرِّبَا", translit: "Aklu ar-Ribā", meaning: "Consuming usury or interest" },
  {
    arabic: "أَكْلُ مَالِ الْيَتِيمِ",
    translit: "Aklu māli al-yatīm",
    meaning: "Devouring or misappropriating the property of an orphan",
  },
  {
    arabic: "التَّوَلِّي يَوْمَ الزَّحْفِ",
    translit: "At-Tawallī yawma az-zaḥf",
    meaning: "Fleeing from the battlefield during war",
  },
  {
    arabic: "قَذْفُ الْمُحْصَنَاتِ الْغَافِلَاتِ الْمُؤْمِنَاتِ",
    translit: "Qadhfu al-muḥṣanāti al-ghāfilāti al-mu'mināt",
    meaning: "Falsely accusing chaste, innocent, believing women",
  },
];

const HAL_EXAMPLES = [
  {
    sentence: "خَرَجَ مُحَمَّدٌ بَاكِرًا",
    hal: "بَاكِرًا (bākiran)",
    owner: "مُحَمَّدٌ (Subject)",
    meaning: "Muhammad went out early",
  },
  {
    sentence: "ذَهَبَ مَاشِيًا",
    hal: "مَاشِيًا (māshiyan)",
    owner: "مُحَمَّدٌ (Hidden pronoun)",
    meaning: "He went walking (on foot)",
  },
  {
    sentence: "وَقَفَ مُنْتَظِرًا",
    hal: "مُنْتَظِرًا (muntaziran)",
    owner: "مُحَمَّدٌ (Hidden pronoun)",
    meaning: "He stood waiting",
  },
  {
    sentence: "جَاءَتِ الحَافِلَةُ مُسْرِعَةً",
    hal: "مُسْرِعَةً (musri'atan)",
    owner: "الحَافِلَةُ (Subject)",
    meaning: "The bus came speeding / fast",
  },
  {
    sentence: "رَكِبَ مُحَمَّدٌ الحَافِلَةَ فَرِحًا",
    hal: "فَرِحًا (farihan)",
    owner: "مُحَمَّدٌ (Subject)",
    meaning: "Muhammad boarded happily",
  },
  {
    sentence: "نَزَلَ مُسْرِعًا",
    hal: "مُسْرِعًا (musri'an)",
    owner: "مُحَمَّدٌ (Hidden pronoun)",
    meaning: "He got off hastily / quickly",
  },
];

const HAL_WORDS = [
  { arabic: "بَاكِرًا", translit: "Bākiran", meaning: "Early" },
  { arabic: "مَاشِيًا", translit: "Māshiyan", meaning: "Walking / On foot" },
  { arabic: "مُنْتَظِرًا", translit: "Muntaziran", meaning: "Waiting" },
  {
    arabic: "مُسْرِعًا / مُسْرِعَةً",
    translit: "Musri'an / Musri'atan",
    meaning: "Hastily / Speeding",
  },
  { arabic: "فَرِحًا", translit: "Farihan", meaning: "Happily / Joyfully" },
];

type EssayLine = { arabic: string; english: string };

const ESSAY_POCKETS: PocketItem[] = [
  {
    id: "childrens-rights",
    icon: "👨‍👩‍👧",
    label: "حُقُوقُ الأَوْلاَدِ · Rights of Children",
    note: "5 writing lines",
    content: (
      <EssayLines
        lines={[
          {
            arabic:
              "تُعْتَبَرُ حُقُوقُ الأَوْلاَدِ مِنْ أَهَمِّ الحُقُوقِ فِي الإِسْلاَمِ وَالمُجْتَمَعِ، وَيَجِبُ حُصُولُهَا مِنَ الوَالِدَيْنِ وَالأَقْرِبَاءِ وَالأَوْصِيَاءِ وَالمُجْتَمَعِ وَالحُكُومَةِ.",
            english:
              "Children's rights are among the most important rights in Islam and society, and must be fulfilled by parents, relatives, guardians, society and the government.",
          },
          {
            arabic:
              "وَمِنْ حُقُوقِهِمُ الأَصْلِيَّةِ الطَّعَامُ وَاللِّبَاسُ وَالمَسْكَنُ، وَالوَدُّ وَالتَّرْبِيَةُ وَحِفْظُ العِرْضِ وَالدَّمِ وَالمَالِ.",
            english:
              "Their basic rights include food, clothing and shelter, along with love, upbringing, and the protection of honor, life (blood) and wealth.",
          },
          {
            arabic:
              "وَيَجِبُ عَلَى الآبَاءِ أَنْ يُؤَمِّنُوا لَهُمُ الرِّعَايَةَ وَالتَّرْبِيَةَ الصَّالِحَةَ وَالتَّعْلِيمَ.",
            english: "Parents must provide proper care, a good upbringing and education.",
          },
          {
            arabic: "وَحَرَّمَ اللَّهُ تَعَالَى قَتْلَ الأَوْلاَدِ أَوْ إِهْمَالَهُمْ خَشْيَةَ الفَقْرِ.",
            english:
              "Allah Almighty prohibited killing children or neglecting them out of fear of poverty.",
          },
          {
            arabic:
              "فَيَلْزَمُ أَدَاءُ هَذِهِ الحُقُوقِ فِي أَحْسَنِ صُورَةٍ حَقَّ الأَدَاءِ، وَتَأْمِينُ الحِمَايَةِ وَالمَحَبَّةِ لِلأَوْلاَدِ يَبْنِي مُجْتَمَعًا قَوِيًّا وَمُتَمَاسِكًا.",
            english:
              "These rights must be fulfilled in the best possible manner, and providing protection and love for children builds a strong, cohesive society.",
          },
        ]}
      />
    ),
  },
  {
    id: "suicide",
    icon: "🕊️",
    label: "قَتْلُ النَّفْسِ / الاِنْتِحَارُ · Suicide / Killing Oneself",
    note: "4 writing lines",
    content: (
      <EssayLines
        lines={[
          {
            arabic:
              "الحَيَاةُ نِعْمَةٌ عَظِيمَةٌ مِنَ اللَّهِ تَبَارَكَ وَتَعَالَى، وَهَدِيَّةٌ إِلَهِيَّةٌ مُقَدَّسَةٌ حَرَّمَ اللَّهُ تَعَالَى قَتْلَ النَّفْسِ البَشَرِيَّةِ بِغَيْرِ حَقٍّ.",
            english:
              "Life is a great blessing from Allah (Blessed and Exalted) and a sacred divine gift; Allah Almighty has forbidden taking innocent human life without legal justification.",
          },
          {
            arabic:
              "وَهُوَ اللَّهُ الَّذِي خَلَقَ المَوْتَ وَالحَيَاةَ، وَلَيْسَ لِأَحَدٍ سِوَاهُ القَضَاءُ عَلَيْهَا.",
            english:
              "It is Allah who created death and life, and no one besides Him has the right to end it.",
          },
          {
            arabic:
              "فَوَاجِبٌ عَلَيْنَا أَنْ نُحْتَرِمَ الرُّوحَ وَالحَيَاةَ حَقَّ الاحْتِرَامِ، وَقَدْ حَذَّرَ النَّبِيُّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ مِنَ الاِنْتِحَارِ وَإِذَايَةِ النَّفْسِ.",
            english:
              "So it is obligatory upon us to respect the soul and life with the respect it deserves, and the Prophet (peace be upon him) warned against suicide and harming oneself.",
          },
          {
            arabic:
              "وَلَيْسَ لِأَحَدٍ إِتْلَافُ رُوحِهِ أَيًّا كَانَ السَّبَبُ، مِنْ فَقْرٍ أَوْ مَرَضٍ أَوْ غَيْرِهَا؛ فَحِمَايَةُ أَرْوَاحِ النَّاسِ أَسَاسُ الأَمْنِ وَالأَمَانِ فِي المُجْتَمَعِ.",
            english:
              "No one has the right to destroy their own soul for any reason—poverty, illness or anything else—and protecting human lives is the foundation of peace and security in society.",
          },
        ]}
      />
    ),
  },
  {
    id: "wealth",
    icon: "⚖️",
    label: "تَصَرُّفُ الأَمْوَالِ · Spending / Management of Wealth",
    note: "4 writing lines",
    content: (
      <EssayLines
        lines={[
          {
            arabic:
              "المَالُ نِعْمَةٌ عَظِيمَةٌ مِنَ اللَّهِ تَبَارَكَ وَتَعَالَى، يُعْطِي لِمَنْ يَشَاءُ مِنْ عِبَادِهِ، وَلَكِنَّهُ هُوَ المَالِكُ الحَقِيقُ لِهَذِهِ الأَمْوَالِ كُلِّهَا.",
            english:
              "Wealth is a great blessing from Allah (Blessed and Exalted), which He gives to whomever He wills among His servants; yet Allah alone is the true Owner of all this wealth.",
          },
          {
            arabic:
              "فَالتَّصَرُّفُ السَّلِيمُ فِي الأَمْوَالِ وَاجِبٌ أَخْلاَقِيٌّ وَاجْتِمَاعِيٌّ: أَنْ تُحْفَظَ حَقَّ الحِفَاظِ، وَيُصَرَّفَ كَمَا يُحِبُّ اللَّهُ وَيَرْضَى، وَيُكْتَسَبَ فِي سَبِيلِ الخَيْرِ وَالصَّلَاحِ.",
            english:
              "Proper management of wealth is an ethical and social duty: to safeguard it properly, manage it as Allah loves and is pleased with, and earn it through good and righteous means.",
          },
          {
            arabic:
              "وَأَمَرَ الإِسْلاَمُ بِالْعَدْلِ فِي الكَيْلِ وَالمِيزَانِ وَعَدَمِ الغَشِّ فِي التِّجَارَةِ، وَيَجِبُ تَجَنُّبُ التَّبْذِيرِ وَالإِسْرَافِ وَأَكْلِ أَمْوَالِ النَّاسِ بِالبَاطِلِ.",
            english:
              "Islam commanded justice in weights and measures and forbade cheating in trade; extravagance, wastefulness, and wrongfully consuming people's wealth must be avoided.",
          },
          {
            arabic:
              "وَحِينَ تُنْفَقُ هَذِهِ الأَمْوَالُ لِصَلاحِيَّتِنَا وَلِصَلاحِيَّةِ الأُسْرَةِ وَالعَائِلَةِ وَالمُجْتَمَعِ، لَا سِيَّمَا لِصَلاحِيَّةِ الفُقَرَاءِ وَالبَئسينِ، كَانَ ذَلِكَ سَبَبًا فِي اسْتِقْرَارِ الاَقْتِصَادِ وَرَفَاهِيَةِ المُجْتَمَعِ.",
            english:
              "When this wealth is spent for our own benefit and for the benefit of the family, household and society—especially the poor and the needy—it contributes to economic stability and social welfare.",
          },
        ]}
      />
    ),
  },
  {
    id: "orphan-care",
    icon: "🫱",
    label: "كَفَالَةُ اليَتِيمِ · Caring for the Orphan",
    note: "4 writing lines",
    content: (
      <EssayLines
        lines={[
          {
            arabic: "الْيَتِيمُ مَنْ مَاتَ أَبُوهُ أَوْ أُمُّهُ صَغِيرًا حَتَّى يَصِيرَ بالغًا أَشْدًّا مُكَلَّفًا.",
            english:
              "An orphan is one whose father or mother dies while they are young, until they reach maturity, full strength and legal accountability.",
          },
          {
            arabic:
              "يُحَرِّضُنَا الإِسْلَامُ عَلَى كَفَالَةِ الأَيْتَامِ وَتَرْبِيَتِهِمْ وَحِمَايَتِهِمْ كَمَا نُرَبِّي أَوْلادَنَا، فَنَسُدُّ حَاجَاتِهِمْ وَنُلاطِفُهُمْ حَتَّى لَا يَشْعُرُوا بِحُزْنٍ وَلَا مَشَقَّةٍ فِي حَيَاتِهِمْ.",
            english:
              "Islam encourages us to sponsor, raise and protect orphans just as we raise our own children, and to fulfill their needs and treat them with kindness so they feel no sadness or hardship in their lives.",
          },
          {
            arabic:
              "وَكِفَالَةُ اليَتِيمِ مِنْ أَعْظَمِ الأَعْمَالِ الخَيْرِيَّةِ فِي المُجْتَمَعِ؛ يَرَاهَا الإِسْلَامُ شَيْئًا هَامًّا يُسَبِّبُ دُخُولَ الجَنَّةِ، وَإِزْعَاجَهُمْ ذَنْبًا عَظِيمًا.",
            english:
              "Caring for an orphan is among the greatest charitable deeds in society; Islam views it as a vital act that leads to entering Paradise, and distressing them as a major sin.",
          },
          {
            arabic:
              "وَقَدْ حَثَّ الإِسْلاَمُ عَلَى حِمَايَةِ أَمْوَالِ اليَتَامَى وَعَدَمِ الإِسَاءَةِ إِلَيْهِمْ، قَالَ اللَّهُ تَعَالَى: «وَلَا تَقْرَبُوا مَالَ الْيَتِيمِ إِلَّا بِالَّتِي هِيَ أَحْسَنُ»، فَتَوْفِيرُ الرِّعَايَةِ لَهُ يَضْمَنُ لَهُ المَسْتَقْبَلَ الكَرِيمَ وَيُعَزِّزُ التَّكَافُلَ.",
            english:
              "Islam encouraged the protection of orphans' property and forbade mistreating them; Allah Almighty said: \"And do not approach the property of an orphan except in the best manner.\" Providing care for the orphan guarantees them a dignified future and strengthens social solidarity.",
          },
        ]}
      />
    ),
  },
];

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

/** One essay topic: Arabic line above its merged English translation. */
function EssayLines({ lines }: { lines: EssayLine[] }) {
  return (
    <div className="space-y-5">
      {lines.map((line, i) => (
        <div key={i}>
          <p dir="rtl" className="arabic-body !mb-1 !font-bold text-foreground">
            {line.arabic}
          </p>
          <p dir="ltr" className="translation !mb-0 text-[15px] leading-[1.7] text-muted-foreground">
            {line.english}
          </p>
        </div>
      ))}
    </div>
  );
}

/** A notebook bullet with its English gloss and any sub-examples. */
function NotebookList({ items }: { items: NotebookItem[] }) {
  return (
    <ul className="mb-0 list-disc space-y-3 ps-5">
      {items.map((item, i) => (
        <li key={i}>
          <span dir="rtl" className="arabic-body block !text-[1.1rem] font-semibold text-foreground">
            {item.arabic}
          </span>
          <span dir="ltr" className="translation block !mb-0 text-[14px] text-muted-foreground">
            {item.english}
          </span>
          {item.details && (
            <ul className="mt-1 list-disc space-y-1 ps-5">
              {item.details.map((detail, j) => (
                <li key={j} className="flex flex-wrap items-baseline gap-x-2">
                  <span dir="rtl" className="arabic-body !text-[1rem]">
                    {detail.arabic}
                  </span>
                  <span dir="ltr" className="translation !mb-0 text-[13px] text-muted-foreground">
                    — {detail.english}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function WasiyyatunPage() {
  return (
    <div dir="rtl">
      {/* ── 1. Commands and prohibitions — the first block of the page ─── */}
      <h2 className="arabic-body !text-[1.6rem] !font-bold !mt-0 !mb-1 text-foreground">
        الأَمْرُ وَالنَّهْيُ
      </h2>
      <p dir="ltr" className="translation !mb-6 !font-semibold !text-foreground/80">
        Do&rsquo;s and Don&rsquo;ts
      </p>

      <Comparison
        columns={[
          { title: "الأَمْرُ · Right Column: Do's", children: <NotebookList items={DO_NOTES} /> },
          { title: "النَّهْيُ · Left Column: Don'ts", children: <NotebookList items={DONT_NOTES} /> },
        ]}
      />

      <Callout type="note" title="Quranic Verses">
        <p dir="ltr" className="translation !mb-0">
          Surah Al-An&rsquo;am 151&ndash;152, alongside selections from Surah Al-Isra
        </p>
      </Callout>

      <TableCard
        title="الأَوَامِرُ الشَّرْعِيَّةُ / النَّوَاهِي الشَّرْعِيَّةُ — Divine Commands & Prohibitions"
        headers={[
          "الأَوَامِرُ الشَّرْعِيَّةُ (Divine Commands / Do's)",
          "النَّوَاهِي الشَّرْعِيَّةُ (Divine Prohibitions / Don'ts)",
        ]}
        rows={QURANIC_PRECEPTS.map((row) => ({
          cells: [
            <span key="c">
              <span dir="rtl" className="arabic-body block !text-[1.1rem] font-semibold text-foreground">
                {row.command}
              </span>
              <span dir="ltr" className="translation block !mb-0 text-[14px] text-muted-foreground">
                {row.commandEn}
              </span>
            </span>,
            <span key="p">
              <span dir="rtl" className="arabic-body block !text-[1.1rem] font-semibold text-foreground">
                {row.prohibition}
              </span>
              <span dir="ltr" className="translation block !mb-0 text-[14px] text-muted-foreground">
                {row.prohibitionEn}
              </span>
            </span>,
          ],
        }))}
      />

      {/* ── 2. The seven destructive sins ─────────────────────────────── */}
      <SectionHeading
        id="seven-destructive-sins"
        arabic="السَّبْعُ الْمُوبِقَاتُ"
        english="The Seven Destructive Sins"
      />
      <TableCard
        title="السَّبْعُ الْمُوبِقَاتُ — The Seven Destructive Sins"
        headers={["Sin (Arabic)", "Transliteration", "Meaning"]}
        rows={DESTRUCTIVE_SINS.map((sin) => ({
          cells: [
            <span key="a" dir="rtl" className="arabic-body !text-[1.15rem] font-semibold">
              {sin.arabic}
            </span>,
            <span key="t" className="italic">
              {sin.translit}
            </span>,
            sin.meaning,
          ],
        }))}
      />

      {/* ── 3. Grammar: al-Ḥāl ─────────────────────────────────────────── */}
      <SectionHeading id="al-hal" arabic="الْحَال" english="Al-Hāl — The Adverb of Manner" />

      <TableCard
        title="الْحَال — Breakdown from the Textbook"
        headers={["Sentence", "Al-Hāl (الحَال)", "Ṣāḥib al-Hāl (صَاحِب الحَال)", "Meaning"]}
        rows={HAL_EXAMPLES.map((example) => ({
          cells: [
            <span key="s" dir="rtl" className="arabic-body !text-[1.05rem] font-semibold">
              {example.sentence}
            </span>,
            <span key="h" dir="rtl" className="arabic-body !text-[1.05rem]">
              {example.hal}
            </span>,
            <span key="o" dir="rtl" className="arabic-body !text-[1.05rem]">
              {example.owner}
            </span>,
            example.meaning,
          ],
        }))}
      />

      <TableCard
        title="More examples — Al-Hāl word bank"
        headers={["Al-Hāl", "Transliteration", "Meaning"]}
        rows={HAL_WORDS.map((word) => ({
          cells: [
            <span key="a" dir="rtl" className="arabic-body !text-[1.15rem] font-semibold">
              {word.arabic}
            </span>,
            <span key="t" className="italic">
              {word.translit}
            </span>,
            word.meaning,
          ],
        }))}
      />

      <Callout type="note" title="Notebook">
        <p dir="ltr" className="translation !mb-0">
          Check out examples in notebook also.
        </p>
      </Callout>

      <Callout type="important" title="أَحْكَامُ الحَال · Grammatical Rules">
        <ul className="mb-0 list-disc space-y-2 ps-5">
          <li>
            <strong>Case (الإِعْرَاب):</strong> Al-Hāl is always{" "}
            <Highlight>Mansūb (مَنْصُوب)</Highlight>, ending with Fathah / Tanween Fath (e.g.,
            فَرِحًا, مُسْرِعَةً).
          </li>
          <li>
            <strong>Gender &amp; Number Agreement:</strong> Al-Hāl matches Ṣāḥib al-Hāl in gender
            (masculine vs. feminine) and number (singular, dual, or plural):
            <span dir="rtl" className="arabic-body mt-1 block !text-[1.1rem]">
              رَكِبَ مُحَمَّدٌ فَرِحًا (Masculine singular)
            </span>
          </li>
        </ul>
      </Callout>

      {/* ── 4. Essay helper lines ──────────────────────────────────────── */}
      <h2 id="essay-helpers" dir="ltr" className="!text-[1.6rem] !font-bold !mt-12 !mb-1 !text-left text-foreground">
        Essay Helper Lines
      </h2>
      <p dir="ltr" className="translation !mb-4 !font-semibold !text-foreground/80">
        Four topics — one merged set of lines each
      </p>
      <PocketGrid items={ESSAY_POCKETS} title="Essay helper lines" columns={2} />
    </div>
  );
}
