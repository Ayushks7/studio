
import { DashboardHeader } from "@/components/dashboard-header";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { players } from "@/lib/data";
import { UserPlus, MessageSquare } from "lucide-react";

export default function FriendsPage() {
    // Assuming the first player is the current user, let's show some other players as potential friends
    const otherPlayers = players.slice(1, 4);

    return (
        <>
            <DashboardHeader title="Friends" />
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Manage Your Friends</CardTitle>
                        <CardDescription>Connect with other players on campus.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div>
                            <h3 className="text-lg font-semibold mb-4 font-headline">Your Friends</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {otherPlayers.map(player => (
                                    <Card key={player.id} className="flex flex-col items-center justify-center p-4">
                                         <Avatar className="h-16 w-16 mb-2">
                                            <AvatarImage src={player.avatarUrl} alt={player.name} data-ai-hint="player avatar"/>
                                            <AvatarFallback>{player.name.substring(0,2).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                        <p className="font-semibold">{player.name}</p>
                                        <p className="text-sm text-muted-foreground">ELO: {player.rating}</p>
                                        <div className="flex gap-2 mt-4">
                                            <Button size="sm" variant="outline">
                                                <MessageSquare className="mr-2 h-4 w-4" />
                                                Message
                                            </Button>
                                            <Button size="sm" variant="destructive">
                                                Unfriend
                                            </Button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        </div>
                         <div>
                            <h3 className="text-lg font-semibold mb-4 font-headline">Find New Friends</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                 <Card className="flex flex-col items-center justify-center p-4 text-center">
                                     <p className="text-muted-foreground mb-4">Friend suggestions are coming soon!</p>
                                     <Button>
                                        <UserPlus className="mr-2 h-4 w-4" />
                                        Find Players
                                     </Button>
                                 </Card>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>
        </>
    );
}
