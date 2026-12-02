"use client";

import { useState } from "react";
import { KeyPoint } from "@/components/content/KeyPoint";
import { ChapterIntro } from "@/components/content/ChapterIntro";
import { SummaryLevels } from "@/components/content/SummaryLevels";
import { ContentTabs } from "@/components/content/ContentTabs";
import { ReadRespond } from "@/components/content/ReadRespond";
import { Highlight } from "@/components/content/Highlight";
import { Expandable } from "@/components/content/Expandable";
import { CollapsibleSection } from "@/components/content/CollapsibleSection";

const QA_ITEMS = [
  {
    question: "What does the poet think of stammer primarily?",
    answer: (
      <>
        <p>
          The poet sees stammer not as a handicap, but as a valid mode of speech.
          He redefines it as a natural way of expressing meaning, showing that
          hesitation or breaks in speech are part of human communication.
        </p>
      </>
    ),
  },
  {
    question: "How does the poet link stammer and lameness to silence?",
    answer: (
      <>
        <p>
          The poet says stammer is the silence between a word and its meaning,
          just as lameness is the silence between a word and the deed.
        </p>
        <p>
          Both represent a gap, a delay, or an inability to complete an action
          smoothly.
        </p>
        <p className="t-micro mt-3 italic">(Handwritten notes):</p>
        <ul className="list-disc space-y-1 ps-5 text-[0.95rem]">
          <li>meaning, → അർത്ഥം</li>
          <li>word → വാക്ക്</li>
          <li>action → പ്രവർത്തി</li>
        </ul>
      </>
    ),
  },
  {
    question: "What, according to the poet, does a person do when he stammers?",
    answer: (
      <>
        <p>
          Each time a person stammers, he is making a sacrifice to the
          &ldquo;God of meanings.&rdquo; This means that stammering is an effort
          to reach truth and meaning, even though words may fail.
        </p>
      </>
    ),
  },
  {
    question: "Why does the poet refer to the linguist here?",
    answer: (
      <>
        <p>
          The poet refers to linguists to show that even experts are confused
          when trying to explain whether stammer is a dialect, a language, or
          whether it came before or after language.
        </p>
        <p>
          These questions make linguists themselves &ldquo;stammer,&rdquo;
          highlighting the complexity of speech and meaning.
        </p>
      </>
    ),
  },
  {
    question: "When does stammer become a social phenomenon?",
    answer: (
      <>
        <p>
          Stammer becomes a social phenomenon when an entire people stammer.
        </p>
        <p>
          This happens when a whole community or nation is silenced, oppressed,
          or unable to express itself freely. Then stammer becomes their mother
          tongue.
        </p>
      </>
    ),
  },
  {
    question:
      "Pick out the lines you particularly like and discuss them with a partner.",
    answer: (
      <>
        <p>
          Suggested lines (students can choose any, but here&rsquo;s a model):
        </p>
        <blockquote className="my-3 rounded-r-xl border-l-2 border-border bg-muted/20 py-2 pl-4 pr-3 italic">
          <p>
            &ldquo;God too must have stammered when He created man. / That is
            why all the words of man carry different meanings.”
          </p>
        </blockquote>
        <p>
          Discussion: These lines are powerful because they show that even
          divine creation is imperfect. They explain why human speech is
          ambiguous and layered, and they connect stammer to poetry itself.
        </p>
      </>
    ),
  },
];

const DISCOURSES = [
  {
    id: "movie-blog",
    title: "Movie Blog",
    content: (
      <Expandable title="Model blog — Chennai Express" variant="example">
        <div className="rounded-xl border border-border/40 bg-muted/20 p-5 sm:p-6">
          <p className="t-micro">📱 MY MOVIE BLOG</p>
          <p className="mt-2 text-base font-bold tracking-tight text-foreground sm:text-lg">
            Chennai Express: A Fun-Filled Rollercoaster of Comedy and Culture
          </p>
          <p className="t-micro mt-1">OCTOBER 15, 2026 / BY RAHUL</p>
        </div>
        <div className="mt-5 space-y-4">
          <p>
            I watched <em>Chennai Express</em> on a rainy weekend when I was
            feeling tired and stressed after long hours of studying. Searching
            for something lighthearted to lift my spirits, I decided to give
            this famous Bollywood comedy a go.
          </p>
          <p>
            These days, many comedies rely on dark humor or forced jokes.
            However, <em>Chennai Express</em> comes as a breath of fresh
            air&mdash;a colorful, high-energy entertainer that promises non-stop
            fun from start to finish.
          </p>
          <p>
            The story follows Rahul (Shah Rukh Khan), a 40-year-old Mumbai sweet
            seller who boards the Chennai Express train to immerse his late
            grandfather&rsquo;s ashes in Rameswaram.
          </p>
          <p>
            Along the way, he accidentally helps Meenamma (Deepika Padukone), a
            runaway bride fleeing from her powerful village don father, board
            the train. This accidental encounter plunges Rahul into a wild
            adventure across the heartland of Tamil Nadu.
          </p>
          <p>
            What makes the film so enjoyable is the brilliant comic timing of
            Shah Rukh Khan and Deepika Padukone. Deepika&rsquo;s exaggerated
            South Indian accent and her iconic sleep-talking scene are
            hilarious, while Shah Rukh Khan&rsquo;s expressive reactions and
            witty dialogue delivery keep the audience entertained throughout.
          </p>
          <p>
            Beyond the laughter, the movie is visually stunning, showcasing the
            lush tea gardens of Munnar and the magnificent Dudhsagar Waterfalls.
          </p>
          <p>
            Hit songs such as &ldquo;Lungi Dance&rdquo; and &ldquo;Titli&rdquo;
            add to the fun. The film blends comedy, romance and action
            beautifully.
          </p>
          <p>
            <strong>Final Verdict:</strong> <em>Chennai Express</em> is a total
            stress-buster. It proves that movies don&rsquo;t always need complex
            plots to be memorable&mdash;sometimes, a vibrant journey filled with
            humor and heart is all you need!
          </p>
          <p className="t-micro mt-5">
            ⭐ RATING: 4 / 5 STARS &mdash; A MUST WATCH!
          </p>
        </div>
      </Expandable>
    ),
  },
  {
    id: "appreciation",
    title: "Appreciation",
    content: (
      <>
        <p className="text-base font-bold tracking-tight text-foreground">
          Critical Appreciation of the Poem: <em>Stammer</em>
        </p>

        <h3
          id="appreciation-intro"
          className="text-lg font-semibold mt-8 mb-3 scroll-mt-24 text-foreground"
        >
          Introduction, Title &amp; Central Theme
        </h3>
        <p>
          <strong>Introduction:</strong> <em>Stammer</em> is a thought-provoking
          contemporary poem by Satchidanandan, a renowned modern Malayalam poet.
          It appears in Unit 3, &ldquo;Challenges of Life&rdquo;, of the Class XII
          English textbook.
        </p>
        <p>
          The poem redefines physical imperfection. Stammering is not a handicap
          or a speech defect, but a natural mode of speech and a dialect in its
          own right.
        </p>
        <p>
          <strong>Central theme:</strong> The poem explores the{" "}
          <Highlight color="blue">imperfection of human language</Highlight> and
          the search for true meaning. It also offers a sharp critique of social
          apathy and silence in the face of injustice.
        </p>

        <h3
          id="appreciation-summary"
          className="text-lg font-semibold mt-8 mb-3 scroll-mt-24 text-foreground"
        >
          Detailed Summary &amp; Meaning
        </h3>
        <p>
          The poet begins by drawing a parallel between speech and action.
          Lameness is the silent space between thought and deed; stammering is
          the gap between a spoken word and its exact meaning.
        </p>
        <p>
          He asks whether stammering existed before formal speech or after it.
          Even expert linguists are left confused and stammering themselves.
        </p>
        <p>
          On a spiritual level, every hesitation becomes a devotional sacrifice
          offered to the &ldquo;God of meanings&rdquo; in the search for truth.
        </p>
        <p>
          The poem then turns political: when an entire society hesitates to
          speak against social evils, stammering becomes its collective mother
          tongue.
        </p>
        <p>
          Finally, the poet suggests that God Himself must have stammered while
          creating humankind. Human words therefore carry multiple
          interpretations.
        </p>

        <h3
          id="appreciation-devices"
          className="text-lg font-semibold mt-8 mb-3 scroll-mt-24 text-foreground"
        >
          Poetic Devices, Language &amp; Imagery
        </h3>
        <p className="t-micro">Key figures of speech and structural features</p>
        <ul className="list-disc space-y-2 ps-5">
          <li>
            <strong>Simile:</strong> Hesitation is compared to physical lameness
            (&ldquo;just as lameness is the silence...&rdquo;), and human
            utterances are compared to creative expression
            (&ldquo;stammers, / like poetry&rdquo;).
          </li>
          <li>
            <strong>Metaphor:</strong> Stammering becomes a &ldquo;mode of
            speech&rdquo;, a &ldquo;sacrifice to the God of meanings&rdquo;, and
            a nation&rsquo;s &ldquo;mother tongue&rdquo;.
          </li>
          <li>
            <strong>Irony:</strong> Language experts are made to stammer when
            confronted with basic questions about the origin of speech.
          </li>
          <li>
            <strong>Personification / Divine Metaphor:</strong> God is given the
            human trait of hesitating (&ldquo;God too must have stammered when
            He created man&rdquo;).
          </li>
          <li>
            <strong>Form &amp; Structure:</strong> Free verse has no rigid rhyme
            scheme or meter, giving the poem a conversational, reflective and
            analytical tone.
          </li>
          <li>
            <strong>Imagery:</strong> Visual and auditory images of silence,
            pauses, sacrifices and divine creation create a deep philosophical
            impact.
          </li>
        </ul>

        <h3
          id="appreciation-message"
          className="text-lg font-semibold mt-8 mb-3 scroll-mt-24 text-foreground"
        >
          Message &amp; Personal Conclusion
        </h3>
        <p>
          <strong>Message:</strong> Human language and existence are{" "}
          <Highlight color="yellow">inherently imperfect</Highlight>. Hesitation
          is not a sign of weakness but a thoughtful search for truth.
        </p>
        <p>
          <strong>Social warning:</strong> Silence against social wrongs turns an
          entire community into a passive, stammering society.
        </p>
        <p>
          <strong>Conclusion:</strong> <em>Stammer</em> is a brilliant literary
          work that transforms a physical imperfection into a beautiful metaphor
          for poetry and social truth.
        </p>
      </>
    ),
  },
];

export default function StammerPage() {
  const [activeTab, setActiveTab] = useState("summary");

  return (
    <div className="prose-custom max-w-none">
      <ContentTabs activeTab={activeTab} onTabChange={setActiveTab} />

      {/* ======================== SUMMARY TAB ======================== */}
      {activeTab === "summary" && (
        <div className="animate-fade-in">
          {/* Author */}
          <div id="author">
            <ChapterIntro author="K. Satchidanandan" role="Poet" genre="Poem" />
          </div>

          {/* Introduction */}
          <h2
            id="introduction"
            className="text-2xl font-bold tracking-tight mt-14 mb-5 scroll-mt-24 text-foreground"
          >
            Introduction
          </h2>
          <p>
            <em>Stammer</em> is a short but philosophically rich poem by{" "}
            <Highlight color="yellow">K. Satchidanandan</Highlight>, one of
            India&rsquo;s most respected poets, writing in Malayalam and English.
          </p>
          <p>
            A pioneer of modern Malayalam poetry, he was shortlisted for the
            Nobel Prize for Literature in 2011.
          </p>
          <p>
            In this poem, Satchidanandan redefines stammering &mdash; typically
            seen as a speech defect &mdash; as a{" "}
            <Highlight color="blue">legitimate mode of expression</Highlight>.
            The poem builds from a personal observation to a universal claim:
            all human language is a form of stammering.
          </p>

          {/* Summary */}
          <h2
            id="summary"
            className="text-2xl font-bold tracking-tight mt-14 mb-5 scroll-mt-24 text-foreground"
          >
            Summary
          </h2>
          <SummaryLevels
            quick={
              <ul className="space-y-2 text-foreground/90 text-[1.0625rem] leading-[1.75]">
                <li>
                  <strong>Speech, not defect</strong>: Stammering is a legitimate
                  mode of speech, even a{" "}
                  <Highlight color="yellow">dialect</Highlight>.
                </li>
                <li>
                  <strong>The gap</strong>: It is the pause between word and
                  meaning, like lameness between intention and action.
                </li>
                <li>
                  <strong>Collective silence</strong>: When a people stays quiet
                  before injustice, stammering becomes its mother tongue.
                </li>
              </ul>
            }
            standard={
              <ul className="space-y-2 text-foreground/90 text-[1.0625rem] leading-[1.75]">
                <li>
                  <strong>Poet and premise</strong>: K. Satchidanandan, a modern
                  Malayalam poet, treats stammering as a valid way of speaking,
                  not a handicap.
                </li>
                <li>
                  <strong>Gap and analogy</strong>: Stammering is the silence
                  between word and meaning; the lameness comparison sets it
                  beside the distance between intention and action.
                </li>
                <li>
                  <strong>Unanswered origin</strong>: Whether stammer came before
                  language or after it, and whether it is a dialect or a
                  language, leaves linguists stammering.
                </li>
                <li>
                  <strong>Hesitation as offering</strong>: Each stumble is a
                  sacrifice to the{" "}
                  <Highlight color="yellow">God of meanings</Highlight>.
                </li>
                <li>
                  <strong>Social satire</strong>: When a whole community holds
                  its tongue before injustice, that shared silence becomes its
                  mother tongue.
                </li>
                <li>
                  <strong>Creative openness</strong>: God&rsquo;s stammer at
                  creation explains why human words carry many meanings and why
                  prayer and command both sound <strong>like poetry</strong>.
                </li>
              </ul>
            }
            detailed={
              <ul className="space-y-2 text-foreground/90 text-[1.0625rem] leading-[1.75]">
                <li>
                  <strong>Reframing disability</strong>: Satchidanandan refuses
                  the label of handicap and recasts a physical imperfection as a
                  natural pause in expression. The lameness{" "}
                  <Highlight color="yellow">simile</Highlight> links word and
                  meaning to intention and action.
                </li>
                <li>
                  <strong>Philosophical depth</strong>: Questions about
                  stammer&rsquo;s origin &mdash; before or after language, dialect
                  or language &mdash; baffle linguists. The puzzle points to a
                  language that is{" "}
                  <Highlight color="blue">inherently imperfect</Highlight>.
                </li>
                <li>
                  <strong>Sacred struggle</strong>: Every hesitation becomes a
                  sacrifice to the God of meanings. Difficulty in speaking is
                  shown as devotion to meaning itself.
                </li>
                <li>
                  <strong>Collective identity</strong>: The poem turns private
                  stammer into <Highlight color="green">social satire</Highlight>.
                  Its irony is sharp: when society stays silent before
                  injustice, that silence becomes the people&rsquo;s mother
                  tongue.
                </li>
                <li>
                  <strong>Theological claim</strong>: God &ldquo;must have
                  stammered&rdquo; when creating man. The stammer symbolizes the
                  limit built into language, so words carry multiple
                  interpretations rather than one fixed sense.
                </li>
                <li>
                  <strong>Poetry as stammer</strong>: The closing image makes
                  poetry the clearest form of this imperfection. Because meaning
                  never settles, every utterance &mdash; prayer or command &mdash;
                  stays <strong>open to interpretation</strong>.
                </li>
              </ul>
            }
          />

          {/* Cues for Exam */}
          <div className="my-10 overflow-hidden rounded-lg border border-border bg-card">
            <div className="flex items-baseline justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
              <span className="text-sm font-extrabold tracking-tight text-foreground">
                Cues for Exam
              </span>
              <span className="t-micro">Aider</span>
            </div>
            <ol className="list-decimal space-y-1.5 px-8 pb-5 pt-4 text-[1.0625rem] leading-[1.75] text-foreground/90 marker:font-semibold">
              <li>not a handicap</li>
              <li>comparison between stmmer and lameness</li>
              <li>Philosophical questions -- linguists stammer</li>
              <li>spiritual aspects</li>
              <li>social aspects</li>
              <li>god stammered</li>
              <li>poetry</li>
            </ol>
          </div>

          {/* Thematics */}
          <div id="thematics" className="mt-10">
            <h3
              id="thematics-heading"
              className="text-lg font-semibold mb-5 scroll-mt-24 text-foreground"
            >
              Thematics
            </h3>
            <div className="space-y-6">
              <div className="rounded-xl border border-border/40 bg-muted/20 p-5">
                <blockquote className="border-l-2 border-border ps-4 italic">
                  <p>
                    &ldquo;Each time we stammer, we are offering a sacrifice to
                    the God of meanings&rdquo;
                  </p>
                </blockquote>
                <div className="mt-4 space-y-3">
                  <p>
                    When a person stammers or hesitates while speaking, they are
                    struggling to find the exact word that expresses their inner
                    thought.
                  </p>
                  <p>
                    The poet elevates this hesitation into a sacred act. The pause
                    is not a failure of speech; it is a spiritual
                    &ldquo;sacrifice&rdquo; offered to the &ldquo;God of
                    meanings&rdquo; to ensure that the words spoken are sincere
                    and meaningful rather than superficial.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border/40 bg-muted/20 p-5">
                <blockquote className="border-l-2 border-border ps-4 italic">
                  <p>
                    &ldquo;God too must have stammered.....like poetry&rdquo;
                    &nbsp; - (last stanza)
                  </p>
                </blockquote>
                <div className="mt-4 space-y-3">
                  <p>
                    The poet imaginatively suggests that even God, the Creator,
                    must have hesitated or &ldquo;stammered&rdquo; while creating
                    human beings.
                  </p>
                  <p>
                    Because God hesitated during creation, human beings and human
                    language are inherently imperfect. This divine hesitation is
                    the reason why human words never carry a single, rigid
                    meaning.
                  </p>
                  <p>
                    Every utterance&mdash;from humble prayers to strict
                    commands&mdash;contains multiple layers of interpretation,
                    giving everyday human speech the rich, open-ended quality of
                    poetry.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border/40 bg-muted/20 p-5">
                <p className="text-base font-bold tracking-tight text-foreground">
                  Spiritual Sacrifice and Social Apathy
                </p>
                <blockquote className="mt-3 border-l-2 border-border ps-4 italic">
                  <p>
                    &ldquo;Each time we stammer<br />
                    we are offering a sacrifice<br />
                    to the God of meanings.<br />
                    When a whole people stammer<br />
                    Stammer becomes their mother tongue;<br />
                    just as it is with us now.&rdquo;
                  </p>
                </blockquote>
                <ul className="mt-4 list-disc space-y-2 ps-5 text-foreground/90">
                  <li>
                    <strong>Lines 14&ndash;16:</strong> On an individual level,
                    every hesitation in speech is viewed as a devotional
                    sacrifice made to the &ldquo;God of meanings,&rdquo; where
                    fluent speech is surrendered in pursuit of exact truth and
                    expression.
                  </li>
                  <li>
                    <strong>Lines 17&ndash;19:</strong> Shifting to social satire,
                    the poet observes that when an entire society hesitates and
                    fails to speak out boldly against burning social injustices,
                    stammering ceases to be an individual trait and becomes the
                    nation&rsquo;s collective &ldquo;mother tongue.&rdquo;
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Themes */}
          <div id="themes">
            <h3
              id="language-and-meaning"
              className="text-lg font-semibold mt-10 mb-3 scroll-mt-24 text-foreground"
            >
              Language and Meaning
            </h3>
            <p>
              The poem questions whether stammer precedes or succeeds language, and
              whether it is a dialect or a language itself. These questions suggest
              that <Highlight color="blue">meaning is always imperfect</Highlight>{" "}
              &mdash; all speech is a kind of stammer, struggling to bridge the gap
              between thought and word.
            </p>
            <h3
              id="imperfection-as-universal"
              className="text-lg font-semibold mt-10 mb-3 scroll-mt-24 text-foreground"
            >
              Imperfection as Universal
            </h3>
            <p>
              The final stanza declares that God &ldquo;must have stammered&rdquo;
              when creating man, which is why all human words carry different
              meanings. This reframes imperfection as{" "}
              <Highlight color="yellow">divine origin</Highlight> &mdash; the
              diversity and ambiguity of language is not a flaw but a design.
            </p>
          </div>

          {/* Key Takeaway */}
          <div id="key-takeaway">
            <KeyPoint title="Key Takeaway">
              Stammer is not a handicap but a{" "}
              <Highlight color="yellow">mode of speech</Highlight> &mdash; the
              natural silence between word and meaning. The poem argues that all
              human language carries imperfection, that even God stammered when
              creating man, and that poetry itself is a form of beautiful
              stammering. Embracing imperfection is embracing our humanity.
            </KeyPoint>
          </div>

          <div id="read-and-respond-section" className="mt-14">
            <ReadRespond title="Think and Write" items={QA_ITEMS} />
          </div>
        </div>
      )}

      {/* ======================== CREATIONS TAB ======================== */}
      {activeTab === "creations" && (
        <div className="animate-fade-in space-y-4">
          {DISCOURSES.map((section) => (
            <CollapsibleSection key={section.id} id={section.id} title={section.title}>
              {section.content}
            </CollapsibleSection>
          ))}
        </div>
      )}
    </div>
  );
}
