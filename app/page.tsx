"use client";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Home, Smile, Frown, MoreHorizontal, Book } from "lucide-react";
import WheelOfFortune from "@/components/ui/wheel-of-fortune";
import ResultModal from "@/components/ui/modal";
type Section = "home" | "bonuses" | "penalties" | "glossary";

export default function CodeNamesPage() {
  const [activeSection, setActiveSection] = useState<Section>("home");
  const [resultModalOpen, setResultModalOpen] = useState(false);
  const [resultItem, setResultItem] = useState<{
    title: string;
    description?: string;
  } | null>(null);

  const menuItems = [
    { id: "home" as Section, label: "Home", icon: Home },
    { id: "bonuses" as Section, label: "Bonuses", icon: Smile },
    { id: "penalties" as Section, label: "Penalties", icon: Frown },
    { id: "glossary" as Section, label: "Glossary", icon: Book },
    { id: "other" as Section, label: "Other", icon: MoreHorizontal },
  ];

  const bonusItems = [
    { title: "Time Boost", description: "Guesser has 1 min more think" },
    {
      title: "Request",
      description:
        "Guesser can ask one question the Digital lead must answer by yes or no",
    },
    { title: "Sprint Mode", description: "Team can play twice in a row" },
    {
      title: "Backup Save",
      description:
        "Cancel a bad answer from the guesser and can continue to guess",
    },
    { title: "Bug Fix", description: "Cancel a given penalty" },
  ];

  const malusItems = [
    {
      title: "One Word",
      description: "Leader can say only one word ",
    },
    { title: "No number", description: "Leader can’t say the number of words" },
    { title: "TimeOut", description: "Leader has 30 seconds to give a clue" },
    {
      title: "Silence",
      description: "No verbal communication except for the clue",
    },
    {
      title: "Reverse",
      description: "The guesser gives the clue and the leader guesses",
    },
  ];

  const handleWheelResult = (item: { title: string; description?: string }) => {
    setResultItem(item);
    setResultModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-24">
      <header className="">
        {/* Header App Style */}
        <div className="w-full py-4 md:py-6">
          <div className="max-w-md mx-auto mb-6 flex items-center justify-center gap-2 pt-4">
            <h1 className="text-4xl font-bold text-foreground font-primary">
              Guess the word
            </h1>
          </div>
          {/* full-width separator with subtle shadow */}
          <div className="w-full h-[1px] bg-border/60 shadow-sm" />
        </div>
      </header>
      <main className="container mx-auto max-w-md px-4 py-6 md:py-8">
        {/* Home Section */}
        {activeSection === "home" && (
          <div className="space-y-8">
            <div className="text-center">
              <p className="mx-auto max-w-2xl text-pretty text-muted-foreground md:text-lg">
                Welcome to Guess The Word
              </p>
            </div>
            <Card>
              <CardHeader>
                <CardTitle className="font-primary text-2xl">
                  How to play?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    1
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Form teams
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Split into Blue and Red teams. Each team selects a Digital
                      Lead who alone can see the key card.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    2
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Setup the grid
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Place a 5×5 grid of words. Digital Leads view the key card
                      showing team words, opponent words, neutral words and the
                      Cursed Word. The key card indicates which team starts.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    3
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Give clues
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      The Digital Lead gives a clue plus a number (e.g. "Graphic
                      — 4") to connect 1+ team words. Avoid hinting at opponent
                      words or the Cursed Word.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    4
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Clue rules
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Be precise and creative. Think like your teammates and
                      avoid pointing toward forbidden words.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    5
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Team discussion
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Guessers discuss possible links, narrow options, then
                      point to a card to guess.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    6
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Reveal cards
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      The Digital Lead reveals the marker
                      (Blue/Red/Neutral/Cursed). If it’s yours you may guess
                      again; neutral ends the turn; opponent word benefits the
                      other team; Cursed Word ends the game immediately.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    7
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Special digital rules
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Use the app to spin the wheel for bonuses or penalties.
                      Picked penalties apply on the targeted team’s next turn.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    8
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Victory
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      First team to guess all their words wins. Selecting the
                      Cursed Word causes an immediate loss.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Bonuses Section */}
        {activeSection === "bonuses" && (
          <div className="space-y-6">
            <div className="flex justify-center">
              <WheelOfFortune data={bonusItems} onResult={handleWheelResult} />
            </div>
          </div>
        )}

        {/* Penalties Section */}
        {activeSection === "penalties" && (
          <div className="space-y-6">
            <div className="flex justify-center">
              <WheelOfFortune data={malusItems} onResult={handleWheelResult} />
            </div>
          </div>
        )}

        {/* Glossary Section */}
        {activeSection === "glossary" && (
          <div className="space-y-6">
            <div className="flex flex-col items-start gap-2">
              <h2 className="text-2xl font-bold text-foreground">Glossary</h2>
              <p className="text-sm text-muted-foreground max-w-prose">
                Handy definitions for common digital & marketing terms. Scroll
                or tap a letter to jump to that group.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* A */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    A
                  </div>
                  <h3 className="text-lg font-semibold">A</h3>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">A/B Testing</dt>
                    <dd className="mt-1">
                      A method comparing two versions of a page or element to
                      see which performs better.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Accessibility
                    </dt>
                    <dd className="mt-1">
                      Ensuring digital content can be used by people with
                      disabilities.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      AdWords / Google Ads
                    </dt>
                    <dd className="mt-1">
                      Google’s platform for paid online advertising.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      AI (Artificial Intelligence)
                    </dt>
                    <dd className="mt-1">
                      Technology that enables machines to simulate human
                      intelligence.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Algorithm</dt>
                    <dd className="mt-1">
                      A set of rules a computer follows to solve a problem or
                      perform a task.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">API</dt>
                    <dd className="mt-1">
                      A set of rules that allow software to communicate with
                      other software.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Audience</dt>
                    <dd className="mt-1">
                      The group of users targeted or reached by a brand or
                      campaign.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* B */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    B
                  </div>
                  <h3 className="text-lg font-semibold">B</h3>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Backend</dt>
                    <dd className="mt-1">
                      The server-side part of a website or application.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Bandwidth</dt>
                    <dd className="mt-1">
                      The maximum data transfer capacity of a network
                      connection.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Blockchain</dt>
                    <dd className="mt-1">
                      A decentralized digital ledger used to record transactions
                      securely.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Blog / Post</dt>
                    <dd className="mt-1">
                      Online article published by a company or individual.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Brand Content
                    </dt>
                    <dd className="mt-1">
                      Content created to promote a brand’s identity and values.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Brand Identity
                    </dt>
                    <dd className="mt-1">
                      The visual and emotional elements that define how a brand
                      is perceived.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Browser</dt>
                    <dd className="mt-1">
                      Software used to access websites (e.g., Chrome).
                    </dd>
                  </div>
                </dl>
              </article>

              {/* C */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    C
                  </div>
                  <h3 className="text-lg font-semibold">C</h3>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      Call To Action (CTA)
                    </dt>
                    <dd className="mt-1">
                      A prompt encouraging users to take action (e.g., “Buy
                      Now”).
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Cloud</dt>
                    <dd className="mt-1">
                      Remote servers used to store and process data online.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">CMS</dt>
                    <dd className="mt-1">
                      Software used to create and manage website content (e.g.,
                      WordPress).
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Color Palette
                    </dt>
                    <dd className="mt-1">A set of colors used in design.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Cookies</dt>
                    <dd className="mt-1">
                      Small text files stored by websites to remember user data.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* D */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    D
                  </div>
                  <h3 className="text-lg font-semibold">D</h3>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Dark Web</dt>
                    <dd className="mt-1">
                      Encrypted part of the internet not indexed by search
                      engines.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Data</dt>
                    <dd className="mt-1">
                      Information collected for analysis.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Database</dt>
                    <dd className="mt-1">
                      Structured collection of data stored digitally.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Debug</dt>
                    <dd className="mt-1">To identify and fix code errors.</dd>
                  </div>
                </dl>
              </article>

              {/* E - grouped */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    E
                  </div>
                  <h3 className="text-lg font-semibold">E</h3>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">E-commerce</dt>
                    <dd className="mt-1">
                      Buying and selling goods/services online.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Encryption</dt>
                    <dd className="mt-1">
                      Method of encoding data to keep it secure.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Engagement Rate
                    </dt>
                    <dd className="mt-1">
                      Measure of interactions relative to audience size.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* F - grouped */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    F
                  </div>
                  <h3 className="text-lg font-semibold">F</h3>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">FAQ</dt>
                    <dd className="mt-1">
                      A page answering common user questions.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Favicon</dt>
                    <dd className="mt-1">
                      Small website icon displayed in browser tabs.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Figma</dt>
                    <dd className="mt-1">
                      Collaborative design and prototyping tool.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* remaining letters grouped to keep layout compact */}
              <article className="bg-card p-4 rounded-lg shadow-sm col-span-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    G–W
                  </div>
                  <h3 className="text-lg font-semibold">Other terms</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div>
                    <p>
                      <strong>Git</strong> — Version control system for tracking
                      code changes.
                    </p>
                    <p className="mt-2">
                      <strong>HTTP / HTTPS</strong> — Protocols used to transfer
                      data online.
                    </p>
                    <p className="mt-2">
                      <strong>JavaScript</strong> — Programming language for
                      interactive website features.
                    </p>
                    <p className="mt-2">
                      <strong>KPI</strong> — Metrics used to measure
                      performance.
                    </p>
                    <p className="mt-2">
                      <strong>Landing Page</strong> — Page designed to convert
                      visitors into leads or customers.
                    </p>
                  </div>
                  <div>
                    <p>
                      <strong>Malware</strong> — Malicious software.
                    </p>
                    <p className="mt-2">
                      <strong>Network</strong> — Connected system allowing
                      devices to communicate.
                    </p>
                    <p className="mt-2">
                      <strong>Open Source</strong> — Software whose source code
                      is publicly available.
                    </p>
                    <p className="mt-2">
                      <strong>Opt-in / Opt-out</strong> — Consent to receive or
                      refuse communications.
                    </p>
                    <p className="mt-2">
                      <strong>Owned Media</strong> — Platforms a brand controls
                      (website, newsletter).
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80 pb-safe">
        <div className="mx-auto flex max-w-md items-center justify-around p-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg p-2 transition-colors font-primary ${
                  isActive
                    ? "text-secondary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div
                  className={`rounded-full p-1 ${
                    isActive ? "bg-primary/10" : "bg-transparent"
                  }`}
                >
                  <Icon
                    className={`h-6 w-6 ${isActive ? "fill-primary/20" : ""}`}
                  />
                </div>
                <span className="text-md font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <ResultModal
        open={resultModalOpen}
        item={resultItem}
        onClose={() => {
          setResultModalOpen(false);
          setResultItem(null);
        }}
      />
    </div>
  );
}
