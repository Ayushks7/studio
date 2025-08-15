
"use client";
import { useState, useMemo, useCallback, useEffect } from 'react';
import { Chess } from 'chess.js';
import { Chessboard as ReactChessboard } from 'react-chessboard';
import type { Piece, Square } from 'react-chessboard/dist/chessboard/types';
import { Card, CardContent } from './ui/card';
import { useToast } from '@/hooks/use-toast';

type ChessboardProps = {
    gameMode: "human" | "computer";
    playerColor: 'w' | 'b';
    boardOrientation: 'white' | 'black';
    onGameOver: (result: string) => void;
}

export function Chessboard({ gameMode, playerColor, boardOrientation, onGameOver }: ChessboardProps) {
    const { toast } = useToast();
    const game = useMemo(() => new Chess(), []);
    const [fen, setFen] = useState(game.fen());
    const [moveFrom, setMoveFrom] = useState<Square | ''>('');
    const [optionSquares, setOptionSquares] = useState<Record<string, any>>({});
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

     const isPlayerTurn = () => {
        return game.turn() === playerColor;
    }
    
    const checkGameOver = useCallback(() => {
        if (game.isGameOver()) {
            let resultText = "Game over";
            if (game.isCheckmate()) {
                resultText = `Checkmate! ${game.turn() === 'w' ? 'Black' : 'White'} wins.`;
            } else if (game.isDraw()) {
                resultText = "Draw!";
            } else if (game.isStalemate()) {
                resultText = "Stalemate!";
            } else if (game.isThreefoldRepetition()) {
                resultText = "Draw by threefold repetition!";
            }
            toast({
                title: "Game Over",
                description: resultText,
            });
            onGameOver(resultText);
        }
    }, [game, toast, onGameOver]);

    const makeMove = useCallback((move: string | { from: string; to: string; promotion?: string }) => {
        try {
            const result = game.move(move);
            if (result) {
                setFen(game.fen());
                checkGameOver();
                return true;
            }
        } catch (e) {
            // illegal move
        }
        return false;
    }, [game, checkGameOver]);

    const makeComputerMove = useCallback(() => {
        const possibleMoves = game.moves();
        if (game.isGameOver() || game.isDraw() || possibleMoves.length === 0) {
            return;
        }
        const randomIndex = Math.floor(Math.random() * possibleMoves.length);
        makeMove(possibleMoves[randomIndex]);
    }, [game, makeMove]);

    function onSquareClick(square: Square) {
        if (!isPlayerTurn()) return;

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

        const moveSuccessful = makeMove({ from: moveFrom, to: square, promotion: 'q' });

        if (moveSuccessful && gameMode === 'computer') {
            setTimeout(makeComputerMove, 300);
        }

        setMoveFrom('');
        setOptionSquares({});
    }

    function onPieceDragBegin(piece: Piece, sourceSquare: Square) {
        if (!isPlayerTurn()) return false;
        
        const moves = game.moves({ square: sourceSquare, verbose: true });
        const newSquares: Record<string, any> = {};
        moves.forEach(move => {
            newSquares[move.to] = {
                background:
                    game.get(move.to) && game.get(move.to).color !== game.get(sourceSquare).color
                        ? 'radial-gradient(circle, rgba(0,0,0,.1) 85%, transparent 85%)'
                        : 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)',
                borderRadius: '50%',
            };
        });
        newSquares[sourceSquare] = { background: 'rgba(255, 255, 0, 0.4)' };
        setOptionSquares(newSquares);
        return true;
    }

    function onPieceDrop(sourceSquare: Square, targetSquare: Square) {
        if (!isPlayerTurn()) return false;
        
        const moveSuccessful = makeMove({
            from: sourceSquare,
            to: targetSquare,
            promotion: 'q',
        });

        if (moveSuccessful && gameMode === 'computer') {
            setTimeout(makeComputerMove, 300);
        }
        
        setOptionSquares({});
        return moveSuccessful;
    }

    // This is to avoid hydration errors with react-chessboard
    if (!isClient) {
        return <Card className="w-full max-w-lg shadow-2xl aspect-square" />;
    }

    return (
        <Card className="w-full max-w-lg shadow-2xl">
            <CardContent className="p-2">
                <ReactChessboard
                    position={fen}
                    onSquareClick={onSquareClick}
                    onPieceDragBegin={onPieceDragBegin}
                    onPieceDrop={onPieceDrop}
                    boardOrientation={boardOrientation}
                    arePiecesDraggable={isPlayerTurn()}
                    customBoardStyle={{
                        borderRadius: '0.5rem',
                        overflow: 'hidden',
                    }}
                    customSquareStyles={{
                        ...optionSquares,
                    }}
                />
            </CardContent>
        </Card>
    );
}
    