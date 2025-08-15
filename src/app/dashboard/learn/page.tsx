
import { DashboardHeader } from "@/components/dashboard-header";
import { GameAnalyzer } from "@/components/game-analyzer";
import { DailyPuzzle } from "@/components/daily-puzzle";
import { BeginnersAcademy } from "@/components/beginners-academy";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Puzzle, BookOpen, School } from "lucide-react";


export default function LearnPage() {
  return (
    <>
      <DashboardHeader title="Learning Hub" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-8">
            <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                    <div className="flex items-center gap-3">
                        <Puzzle className="h-6 w-6 text-primary" />
                        <div className="text-left">
                            <h3 className="font-headline text-lg">Daily Puzzle</h3>
                            <p className="text-sm text-muted-foreground">Test your tactical skills with a new challenge every day.</p>
                        </div>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <DailyPuzzle />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                    <div className="flex items-center gap-3">
                        <BookOpen className="h-6 w-6 text-primary" />
                        <div className="text-left">
                            <h3 className="font-headline text-lg">AI Game Analyzer</h3>
                            <p className="text-sm text-muted-foreground">Get expert feedback on your completed games.</p>
                        </div>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                     <GameAnalyzer />
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                    <div className="flex items-center gap-3">
                        <School className="h-6 w-6 text-primary" />
                        <div className="text-left">
                            <h3 className="font-headline text-lg">Beginner's Academy</h3>
                            <p className="text-sm text-muted-foreground">Learn the fundamentals of chess from scratch.</p>
                        </div>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                     <BeginnersAcademy />
                </AccordionContent>
              </AccordionItem>
            </Accordion>
        </div>
      </main>
    </>
  );
}
