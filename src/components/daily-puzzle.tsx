
"use client";

import { useState, useMemo } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Puzzle } from "lucide-react";

// Example puzzle: White to move and mate in 2
const puzzle = {
    fen: "r1bqkbnr/p2p1ppp/1pn1p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
    solution: ["Bxf7+", "Kxf7", "Ne5#"],
    description: "White to move and find the winning combination.",
};

export function DailyPuzzle() {
    const { toast } = useToast();
    const game = useMemo(() => new Chess(puzzle.fen), []);
    const [fen, setFen] = useState(game.fen());
    const [moveIndex, setMoveIndex] = useState(0);

    const makeMove = (move: string | { from: string; to: string; promotion?: string }) => {
        try {
            const result = game.move(move);
            if (result) {
                setFen(game.fen());
                return result;
            }
        } catch (e) {
            // Illegal move
        }
        return null;
    };

    const onPieceDrop = (sourceSquare: string, targetSquare: string) => {
        const move = {
            from: sourceSquare,
            to: targetSquare,
            promotion: 'q',
        };

        const expectedMove = puzzle.solution[moveIndex];
        const moveResult = makeMove(move);

        if (moveResult && moveResult.san === expectedMove) {
            setMoveIndex(moveIndex + 1);
            if (moveIndex + 1 < puzzle.solution.length) {
                // Computer's turn
                setTimeout(() => {
                    const computerMove = puzzle.solution[moveIndex + 1];
                    makeMove(computerMove);
                    setMoveIndex(moveIndex + 2);
                }, 500);
            } else {
                toast({ title: "Success!", description: "Puzzle solved correctly!" });
            }
            return true;
        } else {
            // Incorrect move, reset the puzzle
            game.load(puzzle.fen);
            setFen(game.fen());
            setMoveIndex(0);
            toast({ title: "Incorrect Move", description: "That's not the right move. Try again!", variant: "destructive" });
            return false;
        }
    };
    
    const resetPuzzle = () => {
        game.load(puzzle.fen);
        setFen(game.fen());
        setMoveIndex(0);
        toast({ title: "Puzzle Reset", description: "The puzzle has been reset." });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Puzzle className="text-primary" />
                    Daily Puzzle
                </CardTitle>
                <CardDescription>{puzzle.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                 <div className="w-full max-w-sm">
                    <Chessboard
                        position={fen}
                        onPieceDrop={onPieceDrop}
                         customBoardStyle={{
                            borderRadius: '0.5rem',
                            overflow: 'hidden',
                        }}
                    />
                </div>
            </CardContent>
            <CardFooter className="gap-2">
                <Button onClick={resetPuzzle}>Reset Puzzle</Button>
            </CardFooter>
        </Card>
    );
}
