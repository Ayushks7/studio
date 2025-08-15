
'use client';
import { useState, useEffect } from 'react';
import { DashboardHeader } from "@/components/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { OpponentSuggester } from "@/components/opponent-suggester";
import { Trophy, Swords, Star, BarChart, Bot, User } from "lucide-react";
import type { Player } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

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

export default function DashboardPage() {
    const [user, setUser] = useState<Player | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedProfile = localStorage.getItem('userProfile');
        if (storedProfile) {
            setUser(JSON.parse(storedProfile));
        } else {
            // Only set default user if nothing is in storage
            // This case might happen if user bypasses onboarding
            setUser(defaultUser);
        }
        setLoading(false);
    }, []);

    const gamesPlayed = user ? user.wins + user.losses + user.draws : 0;

  return (
    <>
      <DashboardHeader title="Dashboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8 grid gap-8">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-1"><User /> PvP Rating</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">{user?.ratingPvP ?? '...'}</div>}
              <p className="text-xs text-muted-foreground">Player vs Player</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-1"><Bot /> PvC Rating</CardTitle>
              <BarChart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? <Skeleton className="h-8 w-24" /> : <div className="text-2xl font-bold">{user?.ratingPvC ?? '...'}</div>}
              <p className="text-xs text-muted-foreground">Player vs Computer</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Wins</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
               {loading ? <Skeleton className="h-8 w-12" /> : <div className="text-2xl font-bold">{user?.wins ?? '...'}</div>}
               <p className="text-xs text-muted-foreground">Total games won</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Games Played</CardTitle>
              <Swords className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? <Skeleton className="h-8 w-12" /> : <div className="text-2xl font-bold">{gamesPlayed}</div>}
               <p className="text-xs text-muted-foreground">Across all modes</p>
            </CardContent>
          </Card>
        </div>

        <div>
            <OpponentSuggester />
        </div>
      </main>
    </>
  );
}
