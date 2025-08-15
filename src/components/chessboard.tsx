
"use client";
import { useState, useMemo, useCallback, useEffect } from 'react';
import { Chess } from 'chess.js';
import { Chessboard as ReactChessboard } from 'react-chessboard';
import type { Piece, Square } from 'react-chessboard/dist/chessboard/types';
import { Card, CardContent } from './ui/card';
import { useToast } from '@/hooks/use-toast';
import { makeBestMove } from '@/ai/flows/make-best-move';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from './ui/button';
import { Icons } from './icons';

type ChessboardProps = {
    gameMode: "human" | "computer";
    playerColor: 'w' | 'b';
    boardOrientation: 'white' | 'black';
    onGameOver: (result: string, pgn: string, winner: 'w' | 'b' | 'd') => void;
    onTurnChange: (turn: 'w' | 'b') => void;
    computerDifficulty: number;
    timeControl: "untimed" | "5+0" | "15+5";
}

type PromotionMove = {
    from: Square;
    to: Square;
}

export function Chessboard({ gameMode, playerColor, boardOrientation, onGameOver, onTurnChange, computerDifficulty, timeControl }: ChessboardProps) {
    const { toast } = useToast();
    const game = useMemo(() => new Chess(), []);
    const [fen, setFen] = useState(game.fen());
    const [moveFrom, setMoveFrom] = useState<Square | ''>('');
    const [optionSquares, setOptionSquares] = useState<Record<string, any>>({});
    const [isClient, setIsClient] = useState(false);
    const [isPromotionDialogOpen, setIsPromotionDialogOpen] = useState(false);
    const [promotionMove, setPromotionMove] = useState<PromotionMove | null>(null);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const isPlayerTurn = useCallback(() => {
        return game.turn() === playerColor;
    }, [game, playerColor]);
    
    const checkGameOver = useCallback(() => {
        if (game.isGameOver()) {
            let resultText = "Game over";
            let winner: 'w' | 'b' | 'd' = 'd';
            if (game.isCheckmate()) {
                winner = game.turn() === 'w' ? 'b' : 'w';
                resultText = `Checkmate! ${winner === 'w' ? 'White' : 'Black'} wins.`;
            } else if (game.isDraw()) {
                resultText = "Draw!";
            } else if (game.isStalemate()) {
                resultText = "Stalemate!";
            } else if (game.isThreefoldRepetition()) {
                resultText = "Draw by threefold repetition!";
            }
            onGameOver(resultText, game.pgn(), winner);
        }
    }, [game, onGameOver]);

    const makeComputerMove = useCallback(async () => {
        if (game.isGameOver() || isPlayerTurn()) {
            return;
        }
    
        const possibleMoves = game.moves({ verbose: true });
        if (possibleMoves.length === 0) {
            checkGameOver();
            return;
        }
    
        // Difficulty Threshold: 1200 ELO
        // Below this, the AI plays random moves. Above this, it starts using the Genkit flow.
        const useAIBestMove = computerDifficulty > 1200;
        
        // The higher the difficulty above the threshold, the higher the chance of using the best move.
        const bestMoveChance = (computerDifficulty - 1200) / (2000 - 1200);
        let move;
    
        if (useAIBestMove && Math.random() < bestMoveChance) {
             try {
                const result = await makeBestMove({ fen: game.fen() });
                move = result.move;
            } catch (error) {
                console.error("AI failed to make a move, making a random one.", error);
                const randomIndex = Math.floor(Math.random() * possibleMoves.length);
                move = possibleMoves[randomIndex].san;
            }
        } else {
             const randomIndex = Math.floor(Math.random() * possibleMoves.length);
             move = possibleMoves[randomIndex].san;
        }
    
        const moveResult = game.move(move);
        if (moveResult) {
            setFen(game.fen());
            onTurnChange(game.turn());
            checkGameOver();
        } else {
            // Fallback to a random move if the suggested move is illegal for some reason
            const randomIndex = Math.floor(Math.random() * possibleMoves.length);
            const fallbackMove = possibleMoves[randomIndex].san;
            game.move(fallbackMove);
            setFen(game.fen());
            onTurnChange(game.turn());
            checkGameOver();
        }
    
    }, [game, isPlayerTurn, computerDifficulty, onTurnChange, checkGameOver]);


    const makeMove = useCallback((move: string | { from: string; to: string; promotion?: string }) => {
        try {
            const result = game.move(move);
            if (result) {
                setFen(game.fen());
                onTurnChange(game.turn());
                checkGameOver();
                return true;
            }
        } catch (e) {
            // illegal move
        }
        return false;
    }, [game, onTurnChange, checkGameOver]);

    useEffect(() => {
        if (gameMode === 'computer' && !isPlayerTurn() && !game.isGameOver()) {
            // Use a timeout to make the computer's move feel more natural
            setTimeout(makeComputerMove, 500);
        }
    }, [fen, gameMode, isPlayerTurn, makeComputerMove, game]);


    function onSquareClick(square: Square) {
        if (!isPlayerTurn() || game.isGameOver()) return;

        function getNewOptionSquares(square: Square) {
            const newSquares: Record<string, any> = {};
            const moves = game.moves({ square, verbose: true });
            if (moves.length === 0) {
                 setOptionSquares({});
                 setMoveFrom('');
                return false;
            }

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
            return true;
        }

        if (!moveFrom) {
            const hasMoves = getNewOptionSquares(square);
            if(hasMoves) setMoveFrom(square);
            return;
        }

        const piece = game.get(moveFrom);
        const isPromotion = (piece.type === 'p' && 
                             (piece.color === 'w' && moveFrom[1] === '7' && square[1] === '8') ||
                             (piece.color === 'b' && moveFrom[1] === '2' && square[1] === '1'));

        if (isPromotion) {
            // Check if the move is legal before showing the dialog
            const moves = game.moves({ square: moveFrom, verbose: true });
            if (moves.some(m => m.to === square)) {
                setPromotionMove({ from: moveFrom, to: square });
                setIsPromotionDialogOpen(true);
            }
            return;
        }

        const moveSuccessful = makeMove({ from: moveFrom, to: square });

        if (!moveSuccessful) {
            // if the move was not successful, it might be a new piece selection
             const hasMoves = getNewOptionSquares(square);
             if (hasMoves) setMoveFrom(square);
             else {
                 setMoveFrom('');
                 setOptionSquares({});
             }
        } else {
             // If move was successful, clear selections
            setMoveFrom('');
            setOptionSquares({});
        }
    }
    
    function onPromotionPieceSelect(piece: 'q' | 'r' | 'b' | 'n') {
        if (promotionMove) {
            makeMove({ from: promotionMove.from, to: promotionMove.to, promotion: piece });
        }
        setPromotionMove(null);
        setIsPromotionDialogOpen(false);
        setMoveFrom('');
        setOptionSquares({});
    }

    // This is to avoid hydration errors with react-chessboard
    if (!isClient) {
        return <Card className="w-full max-w-lg shadow-2xl aspect-square" />;
    }

    const PromotionIcon = ({ piece }: { piece: 'q' | 'r' | 'b' | 'n'}) => {
        const PieceComponent = playerColor === 'w' 
            ? { q: Icons.whiteQueen, r: Icons.whiteRook, b: Icons.whiteBishop, n: Icons.whiteKnight }[piece]
            : { q: Icons.blackQueen, r: Icons.blackRook, b: Icons.blackBishop, n: Icons.blackKnight }[piece];
        return <PieceComponent className="w-24 h-24" />;
    }


    return (
        <>
            <Card className="w-full max-w-lg shadow-2xl">
                <CardContent className="p-2">
                    <ReactChessboard
                        position={fen}
                        onSquareClick={onSquareClick}
                        boardOrientation={boardOrientation}
                        arePiecesDraggable={false}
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

             <Dialog open={isPromotionDialogOpen} onOpenChange={setIsPromotionDialogOpen}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Promote Your Pawn</DialogTitle>
                        <DialogDescription>
                            Choose a piece to promote your pawn to.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="flex justify-around p-4">
                        <Button variant="ghost" size="icon" className="h-28 w-28" onClick={() => onPromotionPieceSelect('q')}><PromotionIcon piece="q"/></Button>
                        <Button variant="ghost" size="icon" className="h-28 w-28" onClick={() => onPromotionPieceSelect('r')}><PromotionIcon piece="r"/></Button>
                        <Button variant="ghost" size="icon" className="h-28 w-28" onClick={() => onPromotionPieceSelect('b')}><PromotionIcon piece="b"/></Button>
                        <Button variant="ghost" size="icon" className="h-28 w-28" onClick={() => onPromotionPieceSelect('n')}><PromotionIcon piece="n"/></Button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
}
