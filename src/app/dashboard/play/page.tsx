
"use client";

import { useState, useEffect, useCallback } from "react";
import { DashboardHeader } from "@/components/dashboard-header";
import { Chessboard } from "@/components/chessboard";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send, Users, Bot, Clock, AlertTriangle, Shuffle, BrainCircuit } from "lucide-react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { GameAnalyzer } from "@/components/game-analyzer";
import type { Game, Player } from "@/lib/types";


function PlayerInfo({ name, rating, avatarUrl, isTurn, timer }: { name: string; rating: number; avatarUrl: string; isTurn?: boolean; timer?: string }) {
    return (
        <div className={`flex items-center justify-between gap-4 p-2 rounded-lg ${isTurn ? 'bg-primary/10' : ''}`}>
            <div className="flex items-center gap-4">
                <Avatar>
                    <AvatarImage src={avatarUrl} data-ai-hint="player avatar"/>
                    <AvatarFallback>{name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="font-semibold">{name}</p>
                    <p className="text-sm text-muted-foreground">Rating: {rating}</p>
                </div>
            </div>
            {timer && (
                <div className="flex items-center gap-2 font-mono text-lg font-semibold bg-secondary px-3 py-1 rounded-md">
                    <Clock className="h-5 w-5 text-muted-foreground" />
                    {timer}
                </div>
            )}
        </div>
    );
}

type GameMode = "human" | "computer";
type TimeControlType = "untimed" | "5+0" | "15+5";
type PlayerColor = "white" | "black" | "random";
type BoardOrientation = "white" | "black";

export default function PlayPage() {
  const [user, setUser] = useState<Player | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>("computer");
  const [timeControl, setTimeControl] = useState<TimeControlType>("untimed");
  const [playerColor, setPlayerColor] = useState<PlayerColor>("random");
  const [computerDifficulty, setComputerDifficulty] = useState([50]);
  const [boardOrientation, setBoardOrientation] = useState<BoardOrientation>("white");
  const [assignedColor, setAssignedColor] = useState<'w' | 'b'>('w');
  const [whiteTime, setWhiteTime] = useState(0);
  const [blackTime, setBlackTime] = useState(0);
  const [isGameStarted, setIsGameStarted] = useState(false);
  const [turn, setTurn] = useState<'w' | 'b'>('w');
  const [gameOver, setGameOver] = useState(false);
  const [gameOverMessage, setGameOverMessage] = useState("");
  const [gamePgn, setGamePgn] = useState("");
  const [showAnalysis, setShowAnalysis] = useState(false);

  useEffect(() => {
    const storedProfile = localStorage.getItem('userProfile');
    if (storedProfile) {
        setUser(JSON.parse(storedProfile));
    } else {
      // router.push('/onboarding'); // Or handle this case appropriately
    }
  }, []);


  const opponentName = gameMode === 'human' ? "Opponent" : "Computer";
  const opponentAvatar = gameMode === 'human' ? "https://placehold.co/100x100.png" : "/bot-avatar.png";

  const timeStringToSeconds = (time: TimeControlType) => {
    if (time === "untimed") return Infinity;
    const [minutes] = time.split('+').map(Number);
    return minutes * 60;
  }

   useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (isGameStarted && timeControl !== 'untimed' && !gameOver) {
        timer = setInterval(() => {
            if (turn === 'w') {
                setWhiteTime((prev) => (prev > 0 ? prev - 1 : 0));
            } else {
                setBlackTime((prev) => (prev > 0 ? prev - 1 : 0));
            }
        }, 1000);
    }
    return () => {
        if (timer) clearInterval(timer);
    };
}, [isGameStarted, turn, gameOver, timeControl]);


  const formatTime = (seconds: number) => {
    if (seconds === Infinity) return "∞";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleStartGame = () => {
    const startTime = timeStringToSeconds(timeControl);
    let finalColor: 'w' | 'b';

    if (gameMode === 'human') {
        finalColor = Math.random() > 0.5 ? 'w' : 'b';
    } else {
        if (playerColor === 'random') {
            finalColor = Math.random() > 0.5 ? 'w' : 'b';
        } else {
            finalColor = playerColor === 'white' ? 'w' : 'b';
        }
    }
    
    setAssignedColor(finalColor);
    setBoardOrientation(finalColor === 'w' ? 'white' : 'black');
    setWhiteTime(startTime);
    setBlackTime(startTime);
    setIsGameStarted(true);
    setGameOver(false);
    setShowAnalysis(false);
    setGameOverMessage("");
    setTurn('w');
  }
  
  const handleGameOver = useCallback((result: string, pgn: string, winner: 'w' | 'b' | 'd') => {
    setGameOver(true);
    setGameOverMessage(result);
    setGamePgn(pgn);

    if (user) {
        let updatedUser = { ...user };
        const ratingType = gameMode === 'computer' ? 'ratingPvC' : 'ratingPvP';
        
        // Simplified ELO update
        const eloChange = 16;
        if (winner === assignedColor) {
            updatedUser.wins += 1;
            updatedUser[ratingType] += eloChange;
        } else if (winner === 'd') {
            updatedUser.draws += 1;
        } else {
            updatedUser.losses += 1;
            updatedUser[ratingType] -= eloChange;
        }

        setUser(updatedUser);
        localStorage.setItem('userProfile', JSON.stringify(updatedUser));
        
        const newGame: Game = {
            id: new Date().toISOString(),
            whitePlayer: { id: 'user', name: user.name, ratingPvC: user.ratingPvC, ratingPvP: user.ratingPvP },
            blackPlayer: { id: opponentName.toLowerCase(), name: opponentName, ratingPvC: computerDifficulty[0], ratingPvP: 1500 },
            result: winner === 'w' ? '1-0' : winner === 'b' ? '0-1' : '1/2-1/2',
            type: gameMode,
            date: new Date().toISOString(),
            pgn: pgn
        };

        const existingGames = JSON.parse(localStorage.getItem('userGames') || '[]');
        localStorage.setItem('userGames', JSON.stringify([newGame, ...existingGames]));
    }
  }, [user, gameMode, assignedColor, computerDifficulty, opponentName]);

  const handleNewGame = () => {
    setIsGameStarted(false);
    setGameOver(false);
    setShowAnalysis(false);
    setGamePgn("");
  }

  const handleReviewGame = () => {
      setGameOver(false);
      setShowAnalysis(true);
  }

  const userRating = gameMode === 'computer' ? user?.ratingPvC : user?.ratingPvP;
  const opponentRating = gameMode === 'computer' ? computerDifficulty[0] : 1500; // Placeholder for human opponent

  const whitePlayer = { name: assignedColor === 'w' ? (user?.name || "You") : opponentName, rating: assignedColor === 'w' ? userRating : opponentRating, avatarUrl: assignedColor === 'w' ? (user?.avatarUrl || "https://placehold.co/100x100.png") : opponentAvatar };
  const blackPlayer = { name: assignedColor === 'b' ? (user?.name || "You") : opponentName, rating: assignedColor === 'b' ? userRating : opponentRating, avatarUrl: assignedColor === 'b' ? (user?.avatarUrl || "https://placehold.co/100x100.png") : opponentAvatar };


  return (
    <div className="flex flex-col h-screen">
      <DashboardHeader title="Live Game" />
       {showAnalysis ? (
           <main className="flex-1 p-4 md:p-6 lg:p-8">
               <Card>
                   <CardHeader>
                       <CardTitle className="font-headline text-2xl flex items-center gap-2"><BrainCircuit /> Game Analysis</CardTitle>
                       <CardDescription>Our AI Grandmaster has analyzed your game. Here's the breakdown.</CardDescription>
                   </CardHeader>
                   <CardContent>
                       <GameAnalyzer defaultPgn={gamePgn} onNewGame={handleNewGame}/>
                   </CardContent>
               </Card>
           </main>
        ) : (
      <main className="flex-1 grid md:grid-cols-3 gap-6 p-4 md:p-6">
        <div className="md:col-span-2 flex flex-col items-center justify-center gap-4">
           {!isGameStarted ? (
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle className="font-headline">Game Setup</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label>Game Mode</Label>
                        <Select value={gameMode} onValueChange={(value) => setGameMode(value as GameMode)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select a game mode" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="human"><div className="flex items-center"><Users className="mr-2 h-4 w-4" /> Play a Friend</div></SelectItem>
                                <SelectItem value="computer"><div className="flex items-center"><Bot className="mr-2 h-4 w-4" /> Play vs. Computer</div></SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div>
                        <Label>Time Control</Label>
                        <Select value={timeControl} onValueChange={(value) => setTimeControl(value as TimeControlType)}>
                            <SelectTrigger>
                                <SelectValue placeholder="Select time control" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="untimed"><div className="flex items-center"><Clock className="mr-2 h-4 w-4" /> Untimed</div></SelectItem>
                                <SelectItem value="5+0"><div className="flex items-center"><Clock className="mr-2 h-4 w-4" /> Blitz (5 min)</div></SelectItem>
                                <SelectItem value="15+5"><div className="flex items-center"><Clock className="mr-2 h-4 w-4" /> Rapid (15 min)</div></SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    {gameMode === 'computer' && (
                        <>
                         <div>
                            <Label>Your Color</Label>
                            <Select value={playerColor} onValueChange={(value) => setPlayerColor(value as PlayerColor)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select your color" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="random"><div className="flex items-center"><Shuffle className="mr-2 h-4 w-4" /> Random</div></SelectItem>
                                    <SelectItem value="white"><div className="flex items-center"><div className="mr-2 h-4 w-4 rounded-full bg-white border"/> White</div></SelectItem>
                                    <SelectItem value="black"><div className="flex items-center"><div className="mr-2 h-4 w-4 rounded-full bg-black border"/> Black</div></SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label>Computer Difficulty (ELO: {computerDifficulty[0]})</Label>
                            <Slider
                                min={400}
                                max={2000}
                                step={100}
                                value={computerDifficulty}
                                onValueChange={setComputerDifficulty}
                            />
                            <div className="flex justify-between text-xs text-muted-foreground">
                                <span>Beginner (400)</span>
                                <span>Expert (2000)</span>
                            </div>
                        </div>
                        </>
                    )}
                </CardContent>
                <CardFooter>
                    <Button onClick={handleStartGame} className="w-full">Start Game</Button>
                </CardFooter>
            </Card>
           ) : (
            <Chessboard
                key={isGameStarted ? 'game-in-progress' : 'new-game'}
                gameMode={gameMode}
                onGameOver={handleGameOver}
                onTurnChange={setTurn}
                playerColor={assignedColor}
                boardOrientation={boardOrientation}
                computerDifficulty={computerDifficulty[0]}
                timeControl={timeControl}
            />
           )}
        </div>
        <div className="flex flex-col gap-6">
            <Card>
                <CardContent className="p-4 space-y-4">
                    <PlayerInfo name={`${blackPlayer.name} (Black)`} rating={blackPlayer.rating || 0} avatarUrl={blackPlayer.avatarUrl} isTurn={turn === 'b'} timer={isGameStarted ? formatTime(blackTime) : undefined} />
                    <Separator />
                    <PlayerInfo name={`${whitePlayer.name} (White)`} rating={whitePlayer.rating || 0} avatarUrl={whitePlayer.avatarUrl} isTurn={turn === 'w'} timer={isGameStarted ? formatTime(whiteTime) : undefined} />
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
                                <p><span className="font-semibold">{opponentName}:</span> Good luck!</p>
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
                 <CardFooter className="p-4 flex gap-2">
                    <Button variant="outline" className="w-full">Offer Draw</Button>
                    <Button variant="destructive" className="w-full">Resign</Button>
                </CardFooter>
            </Card>
        </div>
      </main>
        )}
      <AlertDialog open={gameOver}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2"><AlertTriangle className="text-primary"/> Game Over</AlertDialogTitle>
            <AlertDialogDescription>
              {gameOverMessage}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button variant="outline" onClick={handleNewGame}>New Game</Button>
            <AlertDialogAction onClick={handleReviewGame}>Review Game</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

    