
'use client';

import { useState, useEffect } from 'react';
import { DashboardHeader } from "@/components/dashboard-header";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { UserPlus, Search, UserMinus } from "lucide-react";
import type { Player } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function FriendsPage() {
    const [user, setUser] = useState<Player | null>(null);
    const [allPlayers, setAllPlayers] = useState<Player[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState<Player[]>([]);
    const { toast } = useToast();

    useEffect(() => {
        const storedProfile = localStorage.getItem('userProfile');
        if (storedProfile) {
            setUser(JSON.parse(storedProfile));
        }

        const userAccounts = JSON.parse(localStorage.getItem('userAccounts') || '[]');
        const userProfiles = userAccounts.map((acc: any) => {
             const profile = localStorage.getItem(`userProfile_${acc.rollno}`);
             return profile ? JSON.parse(profile) : null;
        }).filter((p: Player | null) => p !== null);
        
        const allProfiles = JSON.parse(localStorage.getItem('allUserProfiles') || '[]');
        setAllPlayers(allProfiles);

    }, []);
    
    useEffect(() => {
        // When user data is loaded or changed, update allPlayers to exclude self and existing friends
        if (user) {
            const profiles = JSON.parse(localStorage.getItem('allUserProfiles') || '[]');
            const otherPlayers = profiles.filter((p: Player) => p.id !== user.id);
            setAllPlayers(otherPlayers);
        }
    }, [user]);

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const term = e.target.value;
        setSearchTerm(term);

        if (term.trim() === '') {
            setSearchResults([]);
            return;
        }

        const results = allPlayers.filter(p =>
            p.name.toLowerCase().includes(term.toLowerCase()) ||
            p.id.includes(term)
        );
        setSearchResults(results);
    };
    
    const isFriend = (playerId: string) => {
        return user?.friends?.some(friend => friend.id === playerId) ?? false;
    }

    const handleAddFriend = (friend: Player) => {
       if (!user) return;
        const updatedUser = {
            ...user,
            friends: [...(user.friends || []), friend],
        };
        setUser(updatedUser);
        localStorage.setItem('userProfile', JSON.stringify(updatedUser));
        
        // Also update the master list of profiles
        const profiles = JSON.parse(localStorage.getItem('allUserProfiles') || '[]');
        const updatedProfiles = profiles.map((p: Player) => p.id === user.id ? updatedUser : p);
        localStorage.setItem('allUserProfiles', JSON.stringify(updatedProfiles));


        toast({ title: "Friend Added!", description: `${friend.name} is now on your friends list.` });
    };
    
    const handleRemoveFriend = (friendId: string) => {
        if (!user) return;
        const updatedUser = {
            ...user,
            friends: user.friends?.filter(f => f.id !== friendId)
        };
         setUser(updatedUser);
        localStorage.setItem('userProfile', JSON.stringify(updatedUser));

        const friend = user.friends?.find(f => f.id === friendId);
        if (friend) {
             toast({ title: "Friend Removed", description: `${friend.name} has been removed from your friends list.`, variant: 'destructive' });
        }
    }

    const yourFriends = user?.friends || [];

    return (
        <>
            <DashboardHeader title="Friends" />
            <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Find New Friends</CardTitle>
                        <CardDescription>Search for players by their name or roll number.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-2">
                           <div className="relative w-full">
                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             <Input 
                                placeholder="Search by name or roll no..." 
                                className="pl-10"
                                value={searchTerm}
                                onChange={handleSearch}
                             />
                           </div>
                        </div>
                    </CardContent>
                    {searchResults.length > 0 && (
                        <CardContent>
                            <h3 className="text-lg font-semibold mb-4 font-headline">Search Results</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {searchResults.map(player => (
                                    <Card key={player.id}>
                                        <CardContent className="p-4 flex items-center justify-between">
                                            <div className='flex items-center gap-4'>
                                                <Avatar>
                                                    <AvatarImage src={player.avatarUrl} alt={player.name} data-ai-hint="player avatar" />
                                                    <AvatarFallback>{player.name.substring(0,2).toUpperCase()}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-semibold">{player.name}</p>
                                                    <p className="text-sm text-muted-foreground">{player.department}</p>
                                                </div>
                                            </div>
                                            <Button size="sm" onClick={() => handleAddFriend(player)} disabled={isFriend(player.id)}>
                                                <UserPlus className="mr-2 h-4 w-4"/> {isFriend(player.id) ? 'Friend' : 'Add'}
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </CardContent>
                    )}
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Your Friends</CardTitle>
                         {yourFriends.length === 0 && <CardDescription>You haven't added any friends yet.</CardDescription>}
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {yourFriends.length > 0 ? (
                                yourFriends.map(friend => (
                                     <Card key={friend.id}>
                                        <CardContent className="p-4 flex items-center justify-between">
                                            <div className='flex items-center gap-4'>
                                                <Avatar>
                                                    <AvatarImage src={friend.avatarUrl} alt={friend.name} data-ai-hint="player avatar" />
                                                    <AvatarFallback>{friend.name.substring(0,2).toUpperCase()}</AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-semibold">{friend.name}</p>
                                                    <p className="text-sm text-muted-foreground">PvP: {friend.ratingPvP}</p>
                                                </div>
                                            </div>
                                             <Button size="sm" variant="outline" onClick={() => handleRemoveFriend(friend.id)}>
                                                <UserMinus className="mr-2 h-4 w-4"/> Remove
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))
                            ) : (
                                 <div className="text-center p-4 text-muted-foreground col-span-full">
                                    Your friends list is empty. Use the search above to find and add friends.
                                 </div>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </main>
        </>
    );
}
