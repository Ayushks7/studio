
import { DashboardHeader } from "@/components/dashboard-header";
import { GameAnalyzer } from "@/components/game-analyzer";
import { DailyPuzzle } from "@/components/daily-puzzle";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LearnPage() {
  return (
    <>
      <DashboardHeader title="Learning Hub" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="grid gap-8">
          <DailyPuzzle />
          <GameAnalyzer />
          <Card>
            <CardHeader>
                <CardTitle className="font-headline">More Learning Tools</CardTitle>
                <CardDescription>More AI-powered learning features coming soon!</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </main>
    </>
  );
}
