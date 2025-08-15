
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { suggestOpponent } from "@/lib/actions";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "./ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { useToast } from "@/hooks/use-toast";
import { User, Sparkles, Lightbulb } from "lucide-react";
import { Icons } from "./icons";


const SuggestOpponentSchema = z.object({
  skillLevel: z.string().min(1, "Skill level is required."),
  activity: z.string().min(1, "Activity level is required."),
  mutualConnections: z.string(),
});

type SuggestOpponentForm = z.infer<typeof SuggestOpponentSchema>;

type Suggestion = {
    opponentSuggestion: string;
    reason: string;
}

export function OpponentSuggester() {
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<SuggestOpponentForm>({
    resolver: zodResolver(SuggestOpponentSchema),
    defaultValues: {
      skillLevel: "intermediate",
      activity: "occasional",
      mutualConnections: "Alice, Bob",
    },
  });

  async function onSubmit(data: SuggestOpponentForm) {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestOpponent(data);
      setSuggestion(result);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to get opponent suggestion. Please try again.",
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
            <Lightbulb className="text-primary"/>
            AI-Powered Match Suggestions
        </CardTitle>
        <CardDescription>
          Let our AI find the perfect opponent to challenge you based on your skill and connections.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="grid md:grid-cols-3 gap-6">
            <FormField
              control={form.control}
              name="skillLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Skill Level</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select skill level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="activity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Activity</FormLabel>
                   <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select activity level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="frequent">Frequent Player</SelectItem>
                      <SelectItem value="occasional">Occasional Player</SelectItem>
                      <SelectItem value="new">New Player</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="mutualConnections"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mutual Connections (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Alice, Bob" {...field} />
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
              Suggest Opponent
            </Button>
            {suggestion && (
                <Card className="w-full bg-secondary">
                    <CardHeader>
                        <CardTitle className="text-lg font-headline flex items-center gap-2">
                            <User /> Suggested Opponent: {suggestion.opponentSuggestion}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="font-semibold">Reason:</p>
                        <p>{suggestion.reason}</p>
                    </CardContent>
                    <CardFooter>
                        <Button>Challenge Now</Button>
                    </CardFooter>
                </Card>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
