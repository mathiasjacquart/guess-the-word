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
                to read each letter group.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* A */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    A
                  </div>
                  <div className="text-lg font-semibold">A</div>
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
                    <dt className="font-medium text-foreground">
                      API (Application Programming Interface)
                    </dt>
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
                  <div className="text-lg font-semibold">B</div>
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
                  <div>
                    <dt className="font-medium text-foreground">Bot</dt>
                    <dd className="mt-1">
                      An automated software program that performs tasks.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Call To Action (CTA)
                    </dt>
                    <dd className="mt-1">
                      A prompt encouraging users to take action (e.g., "Buy
                      Now").
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Cloud</dt>
                    <dd className="mt-1">
                      Remote servers used to store and process data online.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Cloud Hosting
                    </dt>
                    <dd className="mt-1">
                      Website hosting using distributed cloud resources.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      CMS (Content Management System)
                    </dt>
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
                    <dt className="font-medium text-foreground">
                      Community Manager
                    </dt>
                    <dd className="mt-1">
                      Person managing a brand’s online presence and
                      interactions.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Component</dt>
                    <dd className="mt-1">
                      Reusable UI element in design or development.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Conversion</dt>
                    <dd className="mt-1">
                      When a user completes a desired action (purchase, signup).
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Cookies</dt>
                    <dd className="mt-1">
                      Small text files stored by websites to remember user data.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Crawler / Indexing Robots
                    </dt>
                    <dd className="mt-1">
                      Automated bots that scan the web to index content.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      CSS (Cascading Style Sheets)
                    </dt>
                    <dd className="mt-1">
                      Styling language used to design website appearance.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Cybersecurity
                    </dt>
                    <dd className="mt-1">
                      Protection of digital systems from attacks.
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
                  <div className="text-lg font-semibold">C</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      Call To Action (CTA)
                    </dt>
                    <dd className="mt-1">
                      A prompt encouraging users to take action (e.g., "Buy
                      Now").
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Cloud</dt>
                    <dd className="mt-1">
                      Remote servers used to store and process data online.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Cloud Hosting
                    </dt>
                    <dd className="mt-1">
                      Website hosting using distributed cloud resources.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      CMS (Content Management System)
                    </dt>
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
                    <dt className="font-medium text-foreground">Component</dt>
                    <dd className="mt-1">
                      Reusable UI element in design or development.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Conversion</dt>
                    <dd className="mt-1">
                      When a user completes a desired action (purchase, signup).
                    </dd>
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
                  <div className="text-lg font-semibold">D</div>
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
                  <div>
                    <dt className="font-medium text-foreground">Design</dt>
                    <dd className="mt-1">
                      The visual and functional structure of a digital
                      interface.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Design Guidelines
                    </dt>
                    <dd className="mt-1">
                      Rules that govern how a design should be created.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Design System
                    </dt>
                    <dd className="mt-1">
                      A collection of reusable components and standards for
                      consistent design.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Display / RTB (Real-Time Bidding)
                    </dt>
                    <dd className="mt-1">
                      Automated buying of online ad inventory.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      DNS (Domain Name System)
                    </dt>
                    <dd className="mt-1">
                      System that matches domain names with IP addresses.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Domain Name</dt>
                    <dd className="mt-1">
                      The web address typed in a browser (e.g., example.com).
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Double opt-in
                    </dt>
                    <dd className="mt-1">
                      Subscription method requiring double confirmation from the
                      user.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* E */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    E
                  </div>
                  <div className="text-lg font-semibold">E</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">E-commerce</dt>
                    <dd className="mt-1">
                      Buying and selling goods/services online.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Earned / Paid / Owned Media
                    </dt>
                    <dd className="mt-1">
                      Categories of media exposure: organic, paid, or
                      brand-owned.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Endpoint</dt>
                    <dd className="mt-1">
                      Specific URL where an API receives requests.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Engagement Rate
                    </dt>
                    <dd className="mt-1">
                      Measure of interactions (likes, comments, shares) relative
                      to audience size.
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
                      Ergonomie web (Web Ergonomics)
                    </dt>
                    <dd className="mt-1">
                      Making web interfaces easy and efficient to use.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* F */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    F
                  </div>
                  <div className="text-lg font-semibold">F</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      FAQ (Frequently Asked Questions)
                    </dt>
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
                    <dt className="font-medium text-foreground">
                      Feuille de style / CSS
                    </dt>
                    <dd className="mt-1">
                      Style sheet defining how a website looks.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Figma</dt>
                    <dd className="mt-1">
                      Collaborative design and prototyping tool.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Firewall</dt>
                    <dd className="mt-1">
                      Security tool controlling traffic entering or leaving a
                      network.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Phishing</dt>
                    <dd className="mt-1">
                      Fraud technique to steal information.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Fil d’Ariane (Breadcrumb)
                    </dt>
                    <dd className="mt-1">
                      Navigation element showing the user’s path.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Funnel</dt>
                    <dd className="mt-1">
                      Stages a user goes through before converting.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Function</dt>
                    <dd className="mt-1">
                      A block of code that performs a specific task.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* G */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    G
                  </div>
                  <div className="text-lg font-semibold">G</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Git</dt>
                    <dd className="mt-1">
                      Version control system for tracking code changes.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Google Bot</dt>
                    <dd className="mt-1">
                      Google’s crawler that scans websites for indexing.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Growth Hacking
                    </dt>
                    <dd className="mt-1">
                      Fast, innovative strategies to achieve rapid growth.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Grid System</dt>
                    <dd className="mt-1">
                      Structured layout framework used in design.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* H */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    H
                  </div>
                  <div className="text-lg font-semibold">H</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      HTTP / HTTPS
                    </dt>
                    <dd className="mt-1">
                      Protocols used to transfer data online (HTTPS is secure).
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Hosting / Hébergement
                    </dt>
                    <dd className="mt-1">
                      Service storing website files online.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      HTML (HyperText Markup Language)
                    </dt>
                    <dd className="mt-1">
                      Language structuring website content.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* I */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    I
                  </div>
                  <div className="text-lg font-semibold">I</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Icon</dt>
                    <dd className="mt-1">Small graphic symbol.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Illustrator</dt>
                    <dd className="mt-1">Adobe tool for vector graphics.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Impressions</dt>
                    <dd className="mt-1">
                      Number of times an ad or post is displayed.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Influencer</dt>
                    <dd className="mt-1">
                      Person influencing an audience’s buying decisions.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Infographic</dt>
                    <dd className="mt-1">
                      Visual representation of information.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Interaction Design
                    </dt>
                    <dd className="mt-1">
                      Creating interactive digital experiences.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* J */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    J
                  </div>
                  <div className="text-lg font-semibold">J</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">JavaScript</dt>
                    <dd className="mt-1">
                      Programming language for interactive website features.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* K */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    K
                  </div>
                  <div className="text-lg font-semibold">K</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      KPI (Key Performance Indicator)
                    </dt>
                    <dd className="mt-1">
                      Metrics used to measure performance.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Keylogger</dt>
                    <dd className="mt-1">Malware that records keystrokes.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Keywords</dt>
                    <dd className="mt-1">
                      Words users type into search engines.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* L */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    L
                  </div>
                  <div className="text-lg font-semibold">L</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      Landing Page
                    </dt>
                    <dd className="mt-1">
                      Page designed to convert visitors into leads or customers.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Layout</dt>
                    <dd className="mt-1">Arrangement of elements on a page.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Lead</dt>
                    <dd className="mt-1">
                      Person who shows interest in a product or service.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Lead Nurturing
                    </dt>
                    <dd className="mt-1">
                      Strategy to grow relationships with leads until they
                      convert.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Loop</dt>
                    <dd className="mt-1">
                      Code structure repeating a set of instructions.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* M */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    M
                  </div>
                  <div className="text-lg font-semibold">M</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Malware</dt>
                    <dd className="mt-1">Malicious software.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Marketing Automation
                    </dt>
                    <dd className="mt-1">
                      Tools that automate marketing actions.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Metaverse</dt>
                    <dd className="mt-1">
                      Virtual digital universe combining VR/AR.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Middleware</dt>
                    <dd className="mt-1">
                      Software layer connecting different applications.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Mockup</dt>
                    <dd className="mt-1">
                      Static visual representation of a design.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Meme</dt>
                    <dd className="mt-1">
                      Viral cultural element shared online.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* N */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    N
                  </div>
                  <div className="text-lg font-semibold">N</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      Navigateur (Browser)
                    </dt>
                    <dd className="mt-1">Software used to access websites.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Network</dt>
                    <dd className="mt-1">
                      Connected system allowing devices to communicate.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Newsletter / Mailing List
                    </dt>
                    <dd className="mt-1">
                      E-mail messages sent regularly to subscribers.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* O */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    O
                  </div>
                  <div className="text-lg font-semibold">O</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Open Source</dt>
                    <dd className="mt-1">
                      Software whose source code is publicly available.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Opt-in / Opt-out
                    </dt>
                    <dd className="mt-1">
                      Consent to receive or refuse communications.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Owned Media</dt>
                    <dd className="mt-1">
                      Platforms a brand controls (website, newsletter).
                    </dd>
                  </div>
                </dl>
              </article>

              {/* P */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    P
                  </div>
                  <div className="text-lg font-semibold">P</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      Page d’accueil / Homepage
                    </dt>
                    <dd className="mt-1">The main entry page of a website.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Persona</dt>
                    <dd className="mt-1">
                      Fictional representation of a target user.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Photoshop</dt>
                    <dd className="mt-1">Image editing tool by Adobe.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Pixel</dt>
                    <dd className="mt-1">
                      Smallest unit of a digital image or display.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Plug-in</dt>
                    <dd className="mt-1">
                      Add-on that adds features to software.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Positioning / Ranking
                    </dt>
                    <dd className="mt-1">
                      Place of a website in search engine results.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Premiere Pro
                    </dt>
                    <dd className="mt-1">Adobe tool for video editing.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Prototype</dt>
                    <dd className="mt-1">
                      Early model used to test design ideas.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* Q */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    Q
                  </div>
                  <div className="text-lg font-semibold">Q</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Query</dt>
                    <dd className="mt-1">
                      Request for information from a database or search engine.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* R */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    R
                  </div>
                  <div className="text-lg font-semibold">R</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Ranking</dt>
                    <dd className="mt-1">
                      A website’s position in search results.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Responsive Design
                    </dt>
                    <dd className="mt-1">
                      Layout adapting to all screen sizes.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Retargeting</dt>
                    <dd className="mt-1">
                      Ads shown to users who previously interacted with a site.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      ROI (Return on Investment)
                    </dt>
                    <dd className="mt-1">Measurement of profitability.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      RTB (Real-Time Bidding)
                    </dt>
                    <dd className="mt-1">
                      Automated real-time auction for ad displays.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* S */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    S
                  </div>
                  <div className="text-lg font-semibold">S</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      SEA (Search Engine Advertising)
                    </dt>
                    <dd className="mt-1">Paid search advertising.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      SEO (Search Engine Optimization)
                    </dt>
                    <dd className="mt-1">
                      Techniques to improve search engine ranking.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      SEM (Search Engine Marketing)
                    </dt>
                    <dd className="mt-1">
                      All strategies to gain visibility on search engines.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Server</dt>
                    <dd className="mt-1">
                      Computer providing data/services to other computers.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Session</dt>
                    <dd className="mt-1">
                      A user’s interaction period with a website.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Sitemap</dt>
                    <dd className="mt-1">
                      File listing all website pages to help indexing.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Social Ads</dt>
                    <dd className="mt-1">
                      Paid advertisements on social media.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Spam</dt>
                    <dd className="mt-1">Unsolicited or excessive messages.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Storyboard</dt>
                    <dd className="mt-1">
                      Visual sequence representing scenes of a video.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Streaming</dt>
                    <dd className="mt-1">
                      Real-time delivery of audio/video content.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Storytelling
                    </dt>
                    <dd className="mt-1">
                      Art of telling stories to communicate a message.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* T */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    T
                  </div>
                  <div className="text-lg font-semibold">T</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Terminal</dt>
                    <dd className="mt-1">
                      Text interface to interact with a computer system.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      Template / Gabarit
                    </dt>
                    <dd className="mt-1">
                      Predefined layout or file structure.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Traffic</dt>
                    <dd className="mt-1">Number of visitors to a website.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Typography</dt>
                    <dd className="mt-1">Art of arranging text and fonts.</dd>
                  </div>
                </dl>
              </article>

              {/* U */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    U
                  </div>
                  <div className="text-lg font-semibold">U</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      UI (User Interface)
                    </dt>
                    <dd className="mt-1">
                      Visual elements through which users interact.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      URL (Uniform Resource Locator)
                    </dt>
                    <dd className="mt-1">Web address of a resource.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      User Journey
                    </dt>
                    <dd className="mt-1">
                      Path a user follows across touchpoints.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      UX (User Experience)
                    </dt>
                    <dd className="mt-1">
                      Overall experience of a user when interacting with a
                      product.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">UX Writing</dt>
                    <dd className="mt-1">
                      Writing clear and useful interface text.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* V */}
              <article className="bg-card p-4 rounded-lg shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    V
                  </div>
                  <div className="text-lg font-semibold">V</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">Variable</dt>
                    <dd className="mt-1">
                      A named value that can change in programming.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Versioning</dt>
                    <dd className="mt-1">
                      Tracking and managing changes in code.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      VR (Virtual Reality)
                    </dt>
                    <dd className="mt-1">Immersive digital environment.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">
                      VPN (Virtual Private Network)
                    </dt>
                    <dd className="mt-1">
                      Secure encrypted connection to a network.
                    </dd>
                  </div>
                </dl>
              </article>

              {/* W */}
              <article className="bg-card p-4 rounded-lg shadow-sm col-span-full">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 flex items-center justify-center rounded-full bg-primary text-primary-foreground font-bold text-lg">
                    W
                  </div>
                  <div className="text-lg font-semibold">W</div>
                </div>
                <dl className="space-y-3 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground">
                      Web Analytics
                    </dt>
                    <dd className="mt-1">
                      Tracking and analyzing website data.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Web Culture</dt>
                    <dd className="mt-1">
                      Digital practices, trends and behaviors.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Webhook</dt>
                    <dd className="mt-1">
                      Automated message sent when an event occurs.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Webmail</dt>
                    <dd className="mt-1">Email accessed through a browser.</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Widget</dt>
                    <dd className="mt-1">
                      Small application or interface component.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground">Wireframe</dt>
                    <dd className="mt-1">
                      Blueprint showing a page’s structure without design.
                    </dd>
                  </div>
                </dl>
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
