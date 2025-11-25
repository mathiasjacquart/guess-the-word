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
import { Home, TrendingUp, TrendingDown, MoreHorizontal } from "lucide-react";
import WheelOfFortune from "@/components/ui/wheel-of-fortune";
type Section = "home" | "bonuses" | "penalties" | "other";

export default function CodeNamesPage() {
  const [activeSection, setActiveSection] = useState<Section>("home");

  const menuItems = [
    { id: "home" as Section, label: "Home", icon: Home },
    { id: "bonuses" as Section, label: "Bonuses", icon: TrendingUp },
    { id: "penalties" as Section, label: "Penalties", icon: TrendingDown },
    { id: "other" as Section, label: "Other", icon: MoreHorizontal },
  ];

  const bonusItems = [
    {
      title: "Double Word",
      description: "If you find this word, count 2 points instead of 1",
    },
    {
      title: "Second Chance",
      description: "Replay if you made a mistake",
    },
    {
      title: "Extra Hint",
      description: "The spymaster can give an additional hint",
    },
    { title: "Reveal", description: "Reveal 2 allied cards at random" },
  ];

  const malusItems = [
    {
      title: "Time Limit",
      description: "You have 30 seconds to guess",
    },
    {
      title: "Trap Word",
      description: "One extra word is an assassin this round",
    },
    {
      title: "Short Clue",
      description: "Spymaster can only give a clue up to 4 letters",
    },
    { title: "Penalty", description: "Lose a point if you are wrong" },
  ];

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
                Use this app to manage bonuses, penalties and special rules for
                your Codenames games. May the best team win!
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
                      Form your teams
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Split into two teams: red and blue
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    2
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Choose LeadMasters
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      One player per team becomes the leadmaster
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                    3
                  </div>
                  <div>
                    <h3 className="mb-1 font-primary text-xl font-bold">
                      Apply special rules
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Use this app to draw random bonuses or penalties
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
              <WheelOfFortune data={bonusItems} />
            </div>
          </div>
        )}

        {/* Penalties Section */}
        {activeSection === "penalties" && (
          <div className="space-y-6">
            <div className="flex justify-center">
              <WheelOfFortune data={malusItems} />
            </div>
          </div>
        )}

        {/* Other Rules Section */}
        {activeSection === "other" && (
          <div className="space-y-6">
            <div>
              <h2 className="mb-3 text-3xl font-bold text-foreground">
                Other Rules
              </h2>
              <p className="text-muted-foreground">
                Explore different ways to play Codenames and change the
                experience.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Duel Mode</CardTitle>
                  <CardDescription>
                    Play head-to-head with adapted rules. Players take turns as
                    spymaster and agent.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent">
                    View rules
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Co-op Mode</CardTitle>
                  <CardDescription>
                    One team against the clock. Find all your agents before time
                    runs out.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent">
                    View rules
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Codenames Undercover</CardTitle>
                  <CardDescription>
                    Adult version with edgier words. For friends' nights!
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent">
                    View rules
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Image Mode</CardTitle>
                  <CardDescription>
                    Use images instead of words for a visual experience.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full bg-transparent">
                    View rules
                  </Button>
                </CardContent>
              </Card>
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
                className={`flex flex-col text-lg items-center justify-center gap-1 rounded-lg p-2 transition-colors font-primary ${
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
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
