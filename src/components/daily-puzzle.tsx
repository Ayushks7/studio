
"use client";

import { useState, useMemo, useEffect } from 'react';
import { Chess } from 'chess.js';
import { Chessboard as ReactChessboard } from 'react-chessboard';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Square } from 'react-chessboard/dist/chessboard/types';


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
    const [moveFrom, setMoveFrom] = useState<Square | ''>('');
    const [optionSquares, setOptionSquares] = useState<Record<string, any>>({});
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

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

    function onSquareClick(square: Square) {
        // user's turn
        if (moveIndex % 2 !== 0) return;

        if (!moveFrom) {
            const moves = game.moves({ square, verbose: true });
            if (moves.length > 0) {
                setMoveFrom(square);
                const newSquares: Record<string, any> = {};
                moves.forEach(move => {
                    newSquares[move.to] = {
                        background:
                            game.get(move.to) && game.get(move.to).color !== game.get(square).color
                                ? 'radial-gradient(circle, rgba(0,0,0,.1) 85%, transparent 85%)'
                                : 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)',
                        borderRadius: '50%',
                    };
                });
                newSquares[square] = { background: 'rgba(255, 255, 0, 0.4)' };
                setOptionSquares(newSquares);
            }
            return;
        }

        const gameCopy = new Chess(game.fen());
        const moveResult = gameCopy.move({
            from: moveFrom,
            to: square,
            promotion: 'q', // always promote to a queen for simplicity
        });

        // illegal move
        if (moveResult === null) {
            setMoveFrom('');
            setOptionSquares({});
            return;
        }
        
        const expectedMoveSan = puzzle.solution[moveIndex];
        
        if (moveResult.san === expectedMoveSan) {
            makeMove({ from: moveFrom, to: square, promotion: 'q' });
            const newMoveIndex = moveIndex + 1;
            setMoveIndex(newMoveIndex);

            if (newMoveIndex < puzzle.solution.length) {
                // Computer's turn
                setTimeout(() => {
                    const computerMove = puzzle.solution[newMoveIndex];
                    makeMove(computerMove);
                    setMoveIndex(newMoveIndex + 1);
                }, 500);
            } else {
                toast({ title: "Success!", description: "Puzzle solved correctly!" });
            }
        } else {
            toast({ title: "Incorrect Move", description: "That's not the right solution. Try again!", variant: "destructive" });
        }

        setMoveFrom('');
        setOptionSquares({});
    }
    
    const resetPuzzle = () => {
        game.load(puzzle.fen);
        setFen(game.fen());
        setMoveIndex(0);
        setMoveFrom('');
        setOptionSquares({});
        toast({ title: "Puzzle Reset", description: "The puzzle has been reset." });
    }

    if (!isClient) {
        return <Card className="w-full max-w-sm aspect-square" />;
    }

    return (
        <Card className="border-0 shadow-none">
            <CardContent className="flex justify-center p-0">
                 <div className="w-full max-w-sm">
                    <ReactChessboard
                        position={fen}
                        onSquareClick={onSquareClick}
                        arePiecesDraggable={false}
                         customBoardStyle={{
                            borderRadius: '0.5rem',
                            overflow: 'hidden',
                        }}
                         customSquareStyles={{
                            ...optionSquares,
                        }}
                    />
                </div>
            </CardContent>
            <CardFooter className="gap-2 pt-6 px-0">
                <Button onClick={resetPuzzle}>Reset Puzzle</Button>
            </CardFooter>
        </Card>
    );
}
