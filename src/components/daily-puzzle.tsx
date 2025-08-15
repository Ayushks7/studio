
"use client";

import { useState, useMemo, useEffect, useCallback } from 'react';
import { Chess } from 'chess.js';
import { Chessboard as ReactChessboard } from 'react-chessboard';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import type { Square } from 'react-chessboard/dist/chessboard/types';
import { analyzePuzzle } from '@/lib/actions';
import { Icons } from './icons';
import { Bot, Sparkles } from 'lucide-react';


// Example puzzle: White to move and mate in 2
const puzzle = {
    fen: "r1bqkbnr/p2p1ppp/1pn1p3/2p5/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 0 5",
    solution: ["Bxf7+", "Kxf7", "Ne5#"],
    description: "White to move and find the winning combination.",
};

type Analysis = {
    report: string;
}

export function DailyPuzzle() {
    const { toast } = useToast();
    const game = useMemo(() => new Chess(puzzle.fen), [puzzle.fen]);
    const [fen, setFen] = useState(game.fen());
    const [moveFrom, setMoveFrom] = useState<Square | ''>('');
    const [optionSquares, setOptionSquares] = useState<Record<string, any>>({});
    const [isClient, setIsClient] = useState(false);
    const [isSolved, setIsSolved] = useState(false);
    const [analysis, setAnalysis] = useState<Analysis | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const checkGameOver = useCallback(() => {
        if (game.isCheckmate()) {
            toast({
                title: "Success!",
                description: "Puzzle solved! You can now analyze your solution.",
            });
            setIsSolved(true);
        } else if (game.isDraw() || game.isStalemate() || game.isThreefoldRepetition()) {
             toast({
                title: "Puzzle Failed",
                description: "That's not a checkmate. Reset the puzzle and try again.",
                variant: "destructive"
            });
             setIsSolved(true); // Treat as "ended"
        }
    }, [game, toast]);

    const makeMove = useCallback((move: string | { from: string; to: string; promotion?: string }) => {
        try {
            const result = game.move(move);
            if (result) {
                setFen(game.fen());
                checkGameOver();
                return result;
            }
        } catch (e) {
            // Illegal move
        }
        return null;
    }, [game, checkGameOver]);
    
    // Auto-move for the computer opponent
    const makeOpponentMove = useCallback(() => {
        if (game.isGameOver() || game.turn() === 'w') return;

        const possibleMoves = game.moves();
        if(possibleMoves.length > 0) {
            const randomMove = possibleMoves[Math.floor(Math.random() * possibleMoves.length)];
            makeMove(randomMove);
        }
    }, [game, makeMove]);


    function onSquareClick(square: Square) {
        if (isSolved) return;

        if (!moveFrom) {
            const moves = game.moves({ square, verbose: true });
            if (moves.length > 0 && game.get(square).color === game.turn()) {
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

        const moveResult = makeMove({ from: moveFrom, to: square, promotion: 'q' });

        if(moveResult) {
            // successful move
             if (!game.isGameOver()) {
                setTimeout(makeOpponentMove, 300);
            }
        }
        
        setMoveFrom('');
        setOptionSquares({});
    }
    
    const resetPuzzle = () => {
        game.load(puzzle.fen);
        setFen(game.fen());
        setMoveFrom('');
        setOptionSquares({});
        setIsSolved(false);
        setAnalysis(null);
        toast({ title: "Puzzle Reset", description: "The puzzle has been reset." });
    }

    const handleAnalysis = async () => {
        setIsLoading(true);
        setAnalysis(null);
        try {
            const result = await analyzePuzzle({
                pgn: game.pgn(),
                startingFen: puzzle.fen,
                solution: puzzle.solution.join(' '),
            });
            setAnalysis(result);
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to analyze puzzle. Please try again.",
                variant: "destructive",
            });
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }


    if (!isClient) {
        return <Card className="w-full max-w-sm aspect-square" />;
    }

    return (
        <Card className="border-0 shadow-none">
            <CardDescription>{puzzle.description}</CardDescription>
            <CardContent className="flex justify-center p-0 pt-4">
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
            <CardFooter className="flex-col items-start gap-4 pt-6 px-0">
                <div className="flex gap-2">
                    <Button onClick={resetPuzzle}>Reset Puzzle</Button>
                    {isSolved && (
                        <Button onClick={handleAnalysis} disabled={isLoading}>
                            {isLoading ? (
                                <Icons.spinner className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                                <Sparkles className="mr-2 h-4 w-4" />
                            )}
                            Get Analysis
                        </Button>
                    )}
                </div>
                 {analysis && (
                    <Card className="w-full bg-secondary">
                        <CardHeader>
                        <CardTitle className="text-lg font-headline flex items-center gap-2">
                            <Bot /> Puzzle Analysis
                        </CardTitle>
                        </CardHeader>
                        <CardContent className="prose prose-sm dark:prose-invert max-w-none">
                            <p>{analysis.report}</p>
                        </CardContent>
                    </Card>
                )}
            </CardFooter>
        </Card>
    );
}
