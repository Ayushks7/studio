
"use client";

import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Chessboard } from "@/components/chessboard";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Users, Bot } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


function PlayerInfo({ name, rating, avatarUrl, isTurn }: { name: string; rating: number; avatarUrl: string; isTurn?: boolean }) {
    return (
        <div className={`flex items-center gap-4 p-2 rounded-lg ${isTurn ? 'bg-primary/10' : ''}`}>
            <Avatar>
                <AvatarImage src={avatarUrl} data-ai-hint="player avatar"/>
                <AvatarFallback>{name.substring(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
                <p className="font-semibold">{name}</p>
                <p className="text-sm text-muted-foreground">Rating: {rating}</p>
            </div>
        </div>
    );
}

type GameMode = "human" | "computer";

export default function PlayPage() {
  const [gameMode, setGameMode] = useState<GameMode>("human");

  const opponentName = gameMode === 'human' ? "Opponent (Black)" : "Computer (Black)";
  const opponentAvatar = gameMode === 'human' ? "https://placehold.co/100x100.png" : "/bot-avatar.png"

  return (
    <div className="flex flex-col h-screen">
      <DashboardHeader title="Live Game" />
      <main className="flex-1 grid md:grid-cols-3 gap-6 p-4 md:p-6">
        <div className="md:col-span-2 flex flex-col items-center justify-center gap-4">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="font-headline">Game Mode</CardTitle>
                </CardHeader>
                <CardContent>
                    <Select value={gameMode} onValueChange={(value) => setGameMode(value as GameMode)}>
                        <SelectTrigger className="w-[280px]">
                            <SelectValue placeholder="Select a game mode" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="human"><Users className="mr-2 h-4 w-4" /> Play a Friend</SelectItem>
                            <SelectItem value="computer"><Bot className="mr-2 h-4 w-4" /> Play vs. Computer</SelectItem>
                        </SelectContent>
                    </Select>
                </CardContent>
            </Card>
            <Chessboard gameMode={gameMode} />
        </div>
        <div className="flex flex-col gap-6">
            <Card>
                <CardContent className="p-4 space-y-4">
                    <PlayerInfo name={opponentName} rating={1520} avatarUrl={opponentAvatar} />
                    <Separator />
                    <PlayerInfo name="You (White)" rating={1580} avatarUrl="https://placehold.co/100x100.png" isTurn />
                </CardContent>
            </Card>

            <Card className="flex-1 flex flex-col">
                <CardHeader>
                    <CardTitle className="font-headline text-lg">Moves & Chat</CardTitle>
                </CardHeader>
                <CardContent className="flex-1 p-0 grid grid-cols-2">
                    <ScrollArea className="h-48 md:h-64 pr-2 border-r">
                        <div className="p-4 text-sm font-mono">
                            <p>1. e4 e5</p>
                            <p>2. Nf3 Nc6</p>
                            <p>3. Bb5 a6</p>
                            <p>4. Ba4 Nf6</p>
                            <p>5. O-O Be7</p>
                            <p>6. Re1 b5</p>
                            <p>7. Bb3 d6</p>
                            <p>8. c3 O-O</p>
                        </div>
                    </ScrollArea>
                    <div className="p-4 text-sm flex flex-col justify-between">
                         <ScrollArea className="h-40 md:h-56">
                            <div className="space-y-2">
                                <p><span className="font-semibold">{opponentName.split(" ")[0]}:</span> Good luck!</p>
                                <p><span className="font-semibold text-primary">You:</span> You too!</p>
                            </div>
                         </ScrollArea>
                         <div className="flex items-center gap-2 pt-2">
                             <Input placeholder="Say something..." className="h-9"/>
                             <Button size="icon" className="h-9 w-9">
                                 <Send className="h-4 w-4"/>
                             </Button>
                         </div>
                    </div>
                </CardContent>
                 <CardFooter className="p-4">
                    <Button variant="destructive" className="w-full">Resign</Button>
                </CardFooter>
            </Card>
        </div>
      </main>
    </div>
  );
}
