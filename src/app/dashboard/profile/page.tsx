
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
import { players, games } from "@/lib/data";
import { BarChart, CheckCircle, XCircle, MinusCircle, Star, Camera } from 'lucide-react';
import { Button } from "@/components/ui/button";


export default function ProfilePage() {
    const user = players[0]; // Sample user
    const userGames = games.filter(g => g.whitePlayer.id === user.id || g.blackPlayer.id === user.id);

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
                        <Button variant="outline" size="icon" className="absolute bottom-4 right-0 rounded-full">
                            <Camera className="h-4 w-4"/>
                            <span className="sr-only">Change Profile Picture</span>
                        </Button>
                    </div>
                    <CardTitle className="font-headline text-2xl">{user.name}</CardTitle>
                    <CardDescription>Department of {user.department}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <Badge variant="secondary">Class: {user.class}</Badge>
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
                    <Badge>Opening Master</Badge>
                    <Badge>Night Owl Player</Badge>
                    <Badge variant="outline">5-Win Streak</Badge>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Match History</CardTitle>
                    <CardDescription>Your last {userGames.length} games.</CardDescription>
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
                            {userGames.map(game => {
                                const opponent = game.whitePlayer.id === user.id ? game.blackPlayer : game.whitePlayer;
                                const isWin = (game.whitePlayer.id === user.id && game.result === '1-0') || (game.blackPlayer.id === user.id && game.result === '0-1');
                                const isLoss = (game.whitePlayer.id === user.id && game.result === '0-1') || (game.blackPlayer.id === user.id && game.result === '1-0');
                                
                                return (
                                    <TableRow key={game.id}>
                                        <TableCell className="font-medium">{opponent.name} ({opponent.rating})</TableCell>
                                        <TableCell>
                                            {isWin ? <span className="flex items-center gap-1 text-green-500"><CheckCircle className="h-4 w-4"/> Win</span> :
                                             isLoss ? <span className="flex items-center gap-1 text-destructive"><XCircle className="h-4 w-4"/> Loss</span> :
                                             <span className="flex items-center gap-1 text-muted-foreground"><MinusCircle className="h-4 w-4"/> Draw</span>
                                            }
                                        </TableCell>
                                        <TableCell>{game.opening}</TableCell>
                                        <TableCell>{game.date}</TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
      </main>
    </>
  );
}
