
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { analyzeGame } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { useToast } from "@/hooks/use-toast";
import { Bot, Sparkles, MoveRight, Lightbulb, CheckCircle, XCircle } from "lucide-react";
import { Icons } from "./icons";
import { Badge } from "./ui/badge";

const analyzeGameSchema = z.object({
  pgn: z.string().min(10, "Please enter a valid PGN."),
});

type AnalyzeGameForm = z.infer<typeof analyzeGameSchema>;

type MoveAnalysis = {
  moveNumber: number;
  move: string;
  evaluation: string;
  commentary: string;
  bestAlternative?: string;
}

type Analysis = {
    summary: string;
    moveAnalysis: MoveAnalysis[];
}

const examplePgn = `[Event "Live Chess"]
[Site "Chess.com"]
[Date "2024.01.01"]
[Round "?"]
[White "You"]
[Black "Opponent"]
[Result "1-0"]
[ECO "C41"]
[WhiteElo "1500"]
[BlackElo "1450"]
[TimeControl "900+10"]
[EndTime "10:30:00 PST"]
[Termination "You won by checkmate"]

1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6 5. Nc3 Be7 6. Be2 O-O 7. O-O c5 8.
Nf3 Nc6 9. Bf4 Be6 10. Qd2 a6 11. Rad1 Ne8 12. Nd5 Bxd5 13. Qxd5 Qb6 14. b3
Rd8 15. c3 Nf6 16. Qd3 Rfe8 17. h3 h6 18. Rfe1 Bf8 19. Bf1 Ne5 20. Qe3 Ng6
21. Bh2 Qc6 22. e5 dxe5 23. Rxd8 Rxd8 24. Nxe5 Nxe5 25. Qxe5 Re8 26. Qxe8
Nxe8 27. Rxe8 Qxe8 28. f3 Qe3+ 29. Kh1 Qxc3 30. Bc4 b5 31. Bd5 Qe1+ 32. Bg1
Bd6 33. f4 Bxf4 34. g4 Qg3 35. Bg2 Be3 36. Bh2 Qe1+ 37. Bg1 Qxg1# 1-0`

function getEvaluationVariant(evaluation: string): "default" | "secondary" | "destructive" | "outline" {
    switch (evaluation.toLowerCase()) {
        case 'excellent':
        case 'good':
            return 'default';
        case 'inaccuracy':
            return 'secondary';
        case 'mistake':
        case 'blunder':
            return 'destructive';
        default:
            return 'outline';
    }
}

export function GameAnalyzer({ defaultPgn, onNewGame }: { defaultPgn?: string; onNewGame?: () => void }) {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<AnalyzeGameForm>({
    resolver: zodResolver(analyzeGameSchema),
    defaultValues: {
      pgn: defaultPgn || "",
    },
  });

  async function onSubmit(data: AnalyzeGameForm) {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeGame({ ...data, userId: "user123" });
      setAnalysis(result);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to analyze game. Please try again.",
        variant: "destructive",
      });
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="border-0 shadow-none">
       {!defaultPgn && <CardDescription>
          Paste your game's PGN to get personalized feedback and strategic advice from our AI tutor.
      </CardDescription>}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
           { !defaultPgn && (
             <CardContent className="space-y-4 p-0 pt-6">
                <FormField
                control={form.control}
                name="pgn"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Game PGN</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder={examplePgn}
                        className="min-h-[200px] font-code text-xs"
                        {...field}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
            </CardContent>
           )}
          <CardFooter className="flex-col items-start gap-4 px-0 pt-6">
            <div className="flex gap-2">
                <Button type="submit" disabled={isLoading}>
                {isLoading ? (
                    <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                    <Sparkles className="mr-2 h-4 w-4" />
                )}
                Analyze Game
                </Button>
                {onNewGame && <Button variant="outline" onClick={onNewGame}>Play New Game</Button>}
            </div>
            {isLoading && (
                 <div className="w-full text-center p-8">
                    <Icons.spinner className="mx-auto h-8 w-8 animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">Our AI Grandmaster is analyzing your game...</p>
                 </div>
            )}
            {analysis && (
              <div className="w-full space-y-6">
                <Card className="w-full bg-secondary">
                  <CardHeader>
                    <CardTitle className="text-lg font-headline flex items-center gap-2">
                      <Bot /> AI Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                    <p>{analysis.summary}</p>
                  </CardContent>
                </Card>
                 <h3 className="text-xl font-headline">Key Move Analysis</h3>
                 <div className="space-y-4">
                    {analysis.moveAnalysis.map((move, index) => (
                        <Card key={index}>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center justify-between">
                                    <span>Move {move.moveNumber}: <span className="font-mono bg-muted px-2 py-1 rounded">{move.move}</span></span>
                                    <Badge variant={getEvaluationVariant(move.evaluation)}>{move.evaluation}</Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                               <p>{move.commentary}</p>
                               {move.bestAlternative && (
                                 <div className="bg-background/50 p-3 rounded-md border border-dashed">
                                    <h4 className="font-semibold flex items-center gap-2 mb-2"><Lightbulb className="h-5 w-5 text-yellow-400" /> Better Move Suggested</h4>
                                    <p><span className="font-mono bg-muted px-2 py-1 rounded">{move.bestAlternative}</span> was a stronger alternative.</p>
                                 </div>
                               )}
                            </CardContent>
                        </Card>
                    ))}
                 </div>

              </div>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
