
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
import { BarChart, Star, Camera } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useToast } from '@/hooks/use-toast';

const defaultUser = {
    name: 'New Player',
    avatarUrl: 'https://placehold.co/100x100.png',
    rating: 400,
    wins: 0,
    losses: 0,
    draws: 0,
    department: 'N/A',
    year: 'N/A',
};

export default function ProfilePage() {
    const [user, setUser] = useState(defaultUser);
    const userGames: any[] = [];
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();


    useEffect(() => {
        const storedProfile = localStorage.getItem('userProfile');
        if (storedProfile) {
            const profileData = JSON.parse(storedProfile);
            setUser(profileData);
        }
    }, []);

    const handleAvatarClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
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
                        <span className="text-muted-foreground">ELO Rating</span>
                        <span className="font-bold text-lg">{user.rating}</span>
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
                    <CardDescription>You haven't played any games yet.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Opponent</TableHead>
                                <TableHead>Result</TableHead>
                                <TableHead>Opening</TableHead>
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
                              <></>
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
