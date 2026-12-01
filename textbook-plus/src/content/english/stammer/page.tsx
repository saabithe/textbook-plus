"use client";

import { useState } from "react";
import { Callout } from "@/components/content/Callout";
import { KeyPoint } from "@/components/content/KeyPoint";
import { ChapterIntro } from "@/components/content/ChapterIntro";
import { SummaryLevels } from "@/components/content/SummaryLevels";
import { ContentTabs } from "@/components/content/ContentTabs";
import { ReadRespond } from "@/components/content/ReadRespond";
import { Highlight } from "@/components/content/Highlight";
import { CollapsibleSection } from "@/components/content/CollapsibleSection";

const POEM_LINES = [
  "Stammer is no handicap",
  "It is a mode of speech.",
  "Stammer is the silence that falls",
  "between the word and its meaning,",
  "just as lameness is the",
  "silence that falls between",
  "the word and the deed.",
  "",
  "Did stammer precede language",
  "or succeed it?",
  "Is it only a dialect or",
  "a language itself?",
  "These questions make",
  "the linguists stammer.",
  "",
  "Each time we stammer",
  "we are offering a sacrifice",
  "to the God of meanings.",
  "",
  "When a whole people stammer",
  "Stammer becomes their mother tongue;",
  "just as it is with us now.",
  "",
  "God too must have stammered",
  "when He created man.",
  "That is why all the words of man",
  "carry different meanings.",
  "That is why everything he utters",
  "from his prayers to his commands",
  "stammers,",
  "like poetry.",
];

const QA_ITEMS = [
  {
    question: "What does the poet think of stammer primarily?",
    answer: (
      <>
        The poet considers stammer not a{" "}
        <Highlight color="yellow">handicap</Highlight> but a legitimate{" "}
        <strong>mode of speech</strong>. It is the silence between a word and
        its meaning &mdash; a natural part of human expression, not a
        deficiency.
      </>
    ),
  },
  {
    question: "How does the poet link stammer and lameness to silence?",
    answer: (
      <>
        Stammer is the silence between the{" "}
        <Highlight color="blue">word and its meaning</Highlight>. Lameness is
        the silence between the{" "}
        <Highlight color="green">word and the deed</Highlight>. Both represent
        gaps in the space between intention and expression &mdash; natural,
        human pauses that are part of life.
      </>
    ),
  },
  {
    question: "What, according to the poet, does a person do when he stammers?",
    answer: (
      <>
        Each time a person stammers, he is{" "}
        <Highlight color="yellow">offering a sacrifice</Highlight> to the God
        of meanings. The struggle to articulate is presented as a sacred act
        &mdash; a devotion to the pursuit of meaning itself.
      </>
    ),
  },
  {
    question: "Why does the poet refer to linguists here?",
    answer: (
      <>
        The poet asks whether stammer preceded or succeeded language, and
        whether it is a dialect or a language itself. These are{" "}
        <Highlight color="pink">philosophical questions</Highlight> that even
        linguists cannot answer definitively &mdash; the questions themselves
        make the linguists stammer. This cleverly elevates stammering above
        academic categorization.
      </>
    ),
  },
  {
    question: "When does stammer become a social phenomenon?",
    answer: (
      <>
        When a{" "}
        <Highlight color="yellow">whole people stammer</Highlight>, stammer
        becomes their mother tongue. The poet draws a parallel to his own
        community &mdash; &ldquo;just as it is with us now&rdquo; &mdash;
        suggesting that collective struggle in expression becomes a shared
        linguistic identity.
      </>
    ),
  },
];

const DISCOURSES = [
  {
    id: "the-poem",
    title: "The Poem",
    content: (
      <div className="rounded-xl border border-border/40 bg-muted/20 p-6">
        <p className="text-sm text-muted-foreground mb-4 italic">
          K. Satchidanandan
        </p>
        <div className="space-y-1 text-foreground/90 text-[1.0625rem] leading-[1.85]">
          {POEM_LINES.map((line, i) =>
            line === "" ? (
              <div key={i} className="h-3" />
            ) : (
              <p key={i}>{line}</p>
            )
          )}
        </div>
      </div>
    ),
  },
  {
    id: "poetic-devices",
    title: "Poetic Devices",
    content: (
      <>
        <h3
          id="device-metaphor"
          className="text-lg font-semibold mt-10 mb-3 scroll-mt-24 text-foreground"
        >
          Metaphor
        </h3>
        <p>
          Stammer is described as{" "}
          <Highlight color="yellow">&ldquo;the silence that falls between the
          word and its meaning&rdquo;</Highlight> &mdash; a metaphor that
          reframes stammering as a natural gap in expression rather than a
          defect. The entire poem is built on this central metaphor.
        </p>
        <h3
          id="device-repetition"
          className="text-lg font-semibold mt-10 mb-3 scroll-mt-24 text-foreground"
        >
          Repetition
        </h3>
        <p>
          The word &ldquo;stammer&rdquo; is repeated throughout the poem,
          creating a rhythmic{" "}
          <Highlight color="blue">stuttering effect</Highlight> that mirrors
          the subject itself. The repetition normalizes the act &mdash; the
          more we hear the word, the less unusual it becomes.
        </p>
        <h3
          id="device-parallelism"
          className="text-lg font-semibold mt-10 mb-3 scroll-mt-24 text-foreground"
        >
          Parallelism
        </h3>
        <p>
          The poem uses parallel structures: stammer ↔ silence between word
          and meaning; lameness ↔ silence between word and deed. This{" "}
          <Highlight color="green">structural mirroring</Highlight> elevates
          stammering by placing it alongside other human experiences of gap
          and delay.
        </p>
      </>
    ),
  },
  {
    id: "appreciation",
    title: "Poem Appreciation",
    content: (
      <>
        <Callout type="important">
          <p>
            <em>Stammer</em> by K. Satchidanandan is a powerful free-verse poem
            that redefines stammering as a legitimate form of expression.
          </p>
          <p>
            Written in accessible language, the poem challenges the reader to
            reconsider what constitutes &ldquo;normal&rdquo; speech.
          </p>
        </Callout>
        <p>The poem&rsquo;s argument progresses through four stages:</p>
        <ul className="list-disc space-y-1.5 ps-5">
          <li>stammer as natural silence (stanza 1)</li>
          <li>stammer as philosophical mystery (stanza 2)</li>
          <li>stammer as sacrifice (stanza 3)</li>
          <li>stammer as universal human condition (stanzas 4-5)</li>
        </ul>
        <p>
          The final stanza&rsquo;s reference to God stammering when creating man
          is a <Highlight color="yellow">bold theological claim</Highlight>
          &mdash; if God stammered, then all human language carries the seed of
          imperfection.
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

          <h2
            id="central-theme"
            className="text-2xl font-bold tracking-tight mt-14 mb-5 scroll-mt-24 text-foreground"
          >
            Central Theme
          </h2>
          <p>
            The poem redefines stammer not as a handicap but as a legitimate mode of speech &mdash; the silence that falls between the word and its meaning. It extends this into a universal claim: a whole people&rsquo;s stammer becomes their mother tongue, God must have stammered when creating man and everything humans utter stammers like poetry.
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
            <h3
              id="poetry-itself"
              className="text-lg font-semibold mt-10 mb-3 scroll-mt-24 text-foreground"
            >
              Poetry as Stammer
            </h3>
            <p>
              The poem&rsquo;s closing word &mdash; &ldquo;like poetry&rdquo; &mdash;
              draws a startling parallel. Poetry, with its:
            </p>
            <ul className="list-disc space-y-1.5 ps-5">
              <li>ambiguity</li>
              <li>layered meanings</li>
              <li>deliberate pauses</li>
            </ul>
            <p>
              Poetry is itself a form of stammering. The poem thus argues that{" "}
              <Highlight color="green">all great expression</Highlight> embraces
              imperfection.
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
            <ReadRespond items={QA_ITEMS} />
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
