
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
import { BookOpen, Sparkles, Bot } from "lucide-react";
import { Icons } from "./icons";


const analyzeGameSchema = z.object({
  pgn: z.string().min(10, "Please enter a valid PGN."),
});

type AnalyzeGameForm = z.infer<typeof analyzeGameSchema>;

type Analysis = {
    analysis: string;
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

export function GameAnalyzer() {
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<AnalyzeGameForm>({
    resolver: zodResolver(analyzeGameSchema),
    defaultValues: {
      pgn: "",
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
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <BookOpen className="text-primary"/>
          AI Game Analyzer
        </CardTitle>
        <CardDescription>
          Paste your game's PGN to get personalized feedback and strategic advice from our AI tutor.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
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
          <CardFooter className="flex-col items-start gap-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="mr-2 h-4 w-4" />
              )}
              Analyze Game
            </Button>
            {analysis && (
              <Card className="w-full bg-secondary">
                <CardHeader>
                  <CardTitle className="text-lg font-headline flex items-center gap-2">
                    <Bot /> AI Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                  <p>{analysis.analysis}</p>
                </CardContent>
              </Card>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
