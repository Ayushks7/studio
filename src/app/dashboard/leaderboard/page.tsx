import { DashboardHeader } from "@/components/dashboard-header";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { players } from "@/lib/data";
import type { Player } from "@/lib/types";
import { Crown } from "lucide-react";


function LeaderboardTable({ players }: { players: Player[] }) {
    const sortedPlayers = players.sort((a, b) => b.rating - a.rating);
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-[80px]">Rank</TableHead>
                    <TableHead>Player</TableHead>
                    <TableHead className="text-right">ELO</TableHead>
                    <TableHead className="text-right">Wins</TableHead>
                    <TableHead className="text-right">Losses</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {sortedPlayers.length > 0 ? sortedPlayers.map((player, index) => (
                    <TableRow key={player.id}>
                        <TableCell className="font-medium flex items-center gap-2">
                           {index === 0 && <Crown className="h-5 w-5 text-yellow-400" />}
                           {index + 1}
                        </TableCell>
                        <TableCell>
                            <div className="flex items-center gap-3">
                                <Avatar className="h-9 w-9">
                                    <AvatarImage src={player.avatarUrl} alt={player.name} data-ai-hint="player avatar"/>
                                    <AvatarFallback>{player.name.substring(0,2).toUpperCase()}</AvatarFallback>
                                </Avatar>
                                <span className="font-medium">{player.name}</span>
                            </div>
                        </TableCell>
                        <TableCell className="text-right font-semibold">{player.rating}</TableCell>
                        <TableCell className="text-right text-green-500">{player.wins}</TableCell>
                        <TableCell className="text-right text-destructive">{player.losses}</TableCell>
                    </TableRow>
                )) : (
                    <TableRow>
                        <TableCell colSpan={5} className="h-24 text-center">
                            No players on the leaderboard yet.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    )
}

export default function LeaderboardPage() {
    const csPlayers = players.filter(p => p.department === 'Computer Science');
    const phyPlayers = players.filter(p => p.department === 'Physics');

  return (
    <>
      <DashboardHeader title="Leaderboard" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Rankings</CardTitle>
                <CardDescription>See who is on top of the campus chess scene.</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="global">
                    <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
                        <TabsTrigger value="global">Global</TabsTrigger>
                        <TabsTrigger value="department">Department</TabsTrigger>
                        <TabsTrigger value="class">Class</TabsTrigger>
                    </TabsList>
                    <TabsContent value="global">
                        <LeaderboardTable players={players} />
                    </TabsContent>
                    <TabsContent value="department">
                        <p className="text-muted-foreground py-4">Department leaderboards are coming soon!</p>
                    </TabsContent>
                    <TabsContent value="class">
                        <p className="text-muted-foreground py-4">Class-wise leaderboards are coming soon!</p>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
      </main>
    </>
  );
}
