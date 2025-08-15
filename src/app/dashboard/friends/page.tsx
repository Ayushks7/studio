
import { DashboardHeader } from "@/components/dashboard-header";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { players } from "@/lib/data";
import { UserPlus } from "lucide-react";

export default function FriendsPage() {
    const yourFriends = []; // No friends yet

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
                                {yourFriends.length === 0 ? (
                                    <Card className="flex flex-col items-center justify-center p-4 text-center h-48 col-span-full">
                                         <p className="text-muted-foreground">You haven't added any friends yet.</p>
                                     </Card>
                                ) : (
                                    <p>You have friends!</p>
                                )}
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
