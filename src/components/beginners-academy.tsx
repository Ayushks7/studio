
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

export function BeginnersAcademy() {
    return (
        <Card className="border-0 shadow-none">
            <CardDescription>
                Welcome to the academy! Here you can learn the basics of chess, from how pieces move to advanced strategies.
            </CardDescription>
             <CardContent className="p-0 pt-6">
                <div className="grid gap-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2 text-lg">
                                <GraduationCap className="h-5 w-5 text-primary" />
                                How the Pieces Move
                            </CardTitle>
                            <CardDescription>Coming Soon: An interactive tutorial on the movement of each chess piece.</CardDescription>
                        </CardHeader>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2 text-lg">
                                <GraduationCap className="h-5 w-5 text-primary" />
                                Basic Opening Principles
                            </CardTitle>
                            <CardDescription>Coming Soon: Learn how to control the center and develop your pieces effectively.</CardDescription>
                        </CardHeader>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline flex items-center gap-2 text-lg">
                                <GraduationCap className="h-5 w-5 text-primary" />
                                Common Checkmate Patterns
                            </CardTitle>
                            <CardDescription>Coming Soon: A guide to recognizing and executing key checkmating patterns.</CardDescription>
                        </CardHeader>
                    </Card>
                </div>
            </CardContent>
        </Card>
    );
}
