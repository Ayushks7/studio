
'use client';

import { useState, useEffect, useRef } from 'react';
import { DashboardHeader } from "@/components/dashboard-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { BarChart, Star, Camera, Bot, User as UserIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';
import type { Player, Game } from '@/lib/types';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';


const defaultUser: Player = {
    id: 'user',
    name: 'New Player',
    avatarUrl: 'https://placehold.co/100x100.png',
    ratingPvC: 400,
    ratingPvP: 400,
    wins: 0,
    losses: 0,
    draws: 0,
    department: 'N/A',
    year: 'N/A',
};

export default function ProfilePage() {
    const [user, setUser] = useState<Player | null>(null);
    const [userGames, setUserGames] = useState<Game[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();
    const router = useRouter();


    useEffect(() => {
        const storedProfile = localStorage.getItem('userProfile');
        const rollno = localStorage.getItem('currentUserRollno');

        if (storedProfile && rollno) {
            const profile = JSON.parse(storedProfile);
            // This is the key fix: ensure the loaded profile's ID matches the currently logged-in user.
            if (profile.id === rollno) {
                setUser(profile);
            } else {
                 // Mismatch, this case indicates a different user's profile is stored.
                 // Clear it and redirect to onboarding to create a new profile for the current user.
                 localStorage.removeItem('userProfile');
                 router.push('/onboarding');
            }
        } else {
             // If no profile or no logged-in user, go to onboarding/login.
             router.push('/onboarding');
        }

        const storedGames = localStorage.getItem('userGames');
        if (storedGames) {
            setUserGames(JSON.parse(storedGames));
        }
    }, [router]);

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file && user) {
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                toast({
                    variant: 'destructive',
                    title: 'Image too large',
                    description: 'Please select an image smaller than 2MB.',
                });
                return;
            }
            const reader = new FileReader();
            reader.onload = (e) => {
                const newAvatarUrl = e.target?.result as string;
                const updatedUser = { ...user, avatarUrl: newAvatarUrl };
                setUser(updatedUser);
                localStorage.setItem('userProfile', JSON.stringify(updatedUser));
                toast({
                    title: 'Profile picture updated!',
                });
            };
            reader.readAsDataURL(file);
        }
    };

    const getResultText = (game: Game) => {
        if (!user) return 'N/A';
        
        let playerIsWhite, playerIsBlack;
        // The opponent might not have an id field, but the user always will
        if (game.whitePlayer.id) {
            playerIsWhite = game.whitePlayer.id === user.id;
        }
        if(game.blackPlayer.id) {
            playerIsBlack = game.blackPlayer.id === user.id;
        }

        if (game.result === '1-0') return playerIsWhite ? 'Win' : 'Loss';
        if (game.result === '0-1') return playerIsBlack ? 'Win' : 'Loss';
        if (game.result === '1/2-1/2') return 'Draw';
        return 'N/A';
    }

    const getOpponent = (game: Game) => {
        if (!user) return { name: 'Opponent', rating: 'N/A' };
        
        let opponent;
         if (game.whitePlayer.id && game.whitePlayer.id === user.id) {
            opponent = game.blackPlayer;
        } else {
            opponent = game.whitePlayer;
        }

        const opponentRating = game.type === 'computer' ? opponent.ratingPvC : opponent.ratingPvP;
        return { name: opponent.name, rating: opponentRating };
    }
    
    if (!user) {
        // Can show a loading skeleton here
        return null;
    }

  return (
    <>
      <DashboardHeader title="My Profile" />
      <main className="flex-1 p-4 md:p-6 lg:p-8 grid gap-8 md:grid-cols-3">
        <div className="md:col-span-1 space-y-8">
             <Card>
                <CardHeader className="items-center text-center">
                    <div className="relative">
                        <Avatar className="h-24 w-24 mb-4">
                            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="user avatar"/>
                            <AvatarFallback>{user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <Button variant="outline" size="icon" className="absolute bottom-4 right-0 rounded-full" onClick={handleAvatarClick}>
                            <Camera className="h-4 w-4"/>
                            <span className="sr-only">Change Profile Picture</span>
                        </Button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            className="hidden"
                            accept="image/png, image/jpeg, image/gif"
                        />
                    </div>
                    <CardTitle className="font-headline text-2xl">{user.name}</CardTitle>
                    <CardDescription>Department of {user.department}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <Badge variant="secondary">Class: {user.year}</Badge>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><BarChart className="h-5 w-5"/> Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center gap-1"><UserIcon className="h-4 w-4"/> PvP Rating</span>
                        <span className="font-bold text-lg">{user.ratingPvP}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-muted-foreground flex items-center gap-1"><Bot className="h-4 w-4"/> PvC Rating</span>
                        <span className="font-bold text-lg">{user.ratingPvC}</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Wins</span>
                        <span className="font-semibold text-green-500">{user.wins}</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Losses</span>
                        <span className="font-semibold text-destructive">{user.losses}</span>
                    </div>
                     <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Draws</span>
                        <span className="font-semibold text-muted-foreground">{user.draws}</span>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2"><Star className="h-5 w-5"/> Badges</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                    <p className="text-sm text-muted-foreground">No badges earned yet.</p>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Match History</CardTitle>
                     {userGames.length === 0 && <CardDescription>You haven't played any games yet.</CardDescription>}
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Opponent</TableHead>
                                <TableHead>Result</TableHead>
                                <TableHead>Type</TableHead>
                                <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {userGames.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">
                                        No match history found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                userGames.map(game => {
                                    const opponent = getOpponent(game);
                                    return (
                                    <TableRow key={game.id}>
                                        <TableCell>{opponent.name} ({opponent.rating})</TableCell>
                                        <TableCell>{getResultText(game)}</TableCell>
                                        <TableCell className="capitalize">{game.type}</TableCell>
                                        <TableCell>{format(new Date(game.date), 'dd MMM yyyy')}</TableCell>
                                    </TableRow>
                                )})
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </main>
    </>
  );
}
