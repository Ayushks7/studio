
"use client";
import { useState, useMemo, useCallback } from 'react';
import { Chess } from 'chess.js';
import { Chessboard as ReactChessboard } from 'react-chessboard';
import type { Piece, Square } from 'react-chessboard/dist/chessboard/types';
import { Card, CardContent } from './ui/card';

type ChessboardProps = {
    gameMode: "human" | "computer";
}

export function Chessboard({ gameMode }: ChessboardProps) {
    const game = useMemo(() => new Chess(), []);
    const [fen, setFen] = useState(game.fen());
    const [moveFrom, setMoveFrom] = useState<Square | ''>('');
    const [moveTo, setMoveTo] = useState<Square | null>(null);
    const [showPromotionDialog, setShowPromotionDialog] = useState(false);
    const [rightClickedSquares, setRightClickedSquares] = useState<Record<string, any>>({});
    const [optionSquares, setOptionSquares] = useState<Record<string, any>>({});

    const safeGameMutate = useCallback((modify: (g: Chess) => void) => {
        const update = { ...game };
        modify(update);
        // setGame(update);
    }, [game]);


    function makeRandomMove() {
        const possibleMoves = game.moves({ verbose: true });
        if (game.isGameOver() || game.isDraw() || possibleMoves.length === 0) return;
        const randomIndex = Math.floor(Math.random() * possibleMoves.length);
        const move = possibleMoves[randomIndex];
        safeGameMutate((game) => {
            game.move(move.san);
        });
        setFen(game.fen());
    }

    function onSquareClick(square: Square) {
        setRightClickedSquares({});

        function getMoves(square: Square) {
            const moves = game.moves({
                square,
                verbose: true,
            });
            if (moves.length === 0) {
                return;
            }

            const newSquares: Record<string, any> = {};
            moves.map((move) => {
                newSquares[move.to] = {
                    background:
                        game.get(move.to) && game.get(move.to).color !== game.get(square).color
                            ? 'radial-gradient(circle, rgba(0,0,0,.1) 85%, transparent 85%)'
                            : 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)',
                    borderRadius: '50%',
                };
                return move;
            });
            newSquares[square] = {
                background: 'rgba(255, 255, 0, 0.4)',
            };
            setOptionSquares(newSquares);
        }

        if (!moveFrom) {
            getMoves(square);
            setMoveFrom(square);
            return;
        }


        const gameCopy = new Chess(game.fen());
        const move = gameCopy.move({
            from: moveFrom,
            to: square,
            promotion: 'q',
        });

        // if invalid, setMoveFrom and get available moves
        if (move === null) {
            getMoves(square);
            setMoveFrom(square);
            return;
        }

        // was a valid move, update pieces and fen
        setFen(gameCopy.fen());
        game.load(gameCopy.fen());


        if (gameMode === 'computer') {
            setTimeout(makeRandomMove, 300);
        }
        setMoveFrom('');
        setOptionSquares({});
    }


    function onPieceDragBegin(piece: Piece, sourceSquare: Square) {
        // From https://www.react-chessboard.com/examples#on-piece-drag-begin
        // get list of possible moves for this square
        const moves = game.moves({
            square: sourceSquare,
            verbose: true,
        });

        // if no moves, then must be end of game
        if (moves.length === 0) {
            return;
        }

        // highlight the square they come from
        const newSquares: Record<string, any> = {};
        moves.map((move) => {
            newSquares[move.to] = {
                background:
                    game.get(move.to) && game.get(move.to).color !== game.get(sourceSquare).color
                        ? 'radial-gradient(circle, rgba(0,0,0,.1) 85%, transparent 85%)'
                        : 'radial-gradient(circle, rgba(0,0,0,.1) 25%, transparent 25%)',
                borderRadius: '50%',
            };
            return move;
        });
        newSquares[sourceSquare] = {
            background: 'rgba(255, 255, 0, 0.4)',
        };
        setOptionSquares(newSquares);
    }

    function onPieceDrop(sourceSquare: Square, targetSquare: Square) {
        const gameCopy = new Chess(game.fen());
        const move = gameCopy.move({
            from: sourceSquare,
            to: targetSquare,
            promotion: 'q', // always promote to a queen for simplicity
        });
        setFen(gameCopy.fen());
        game.load(gameCopy.fen());

        // if invalid, return false
        if (move === null) return false;


        if (gameMode === 'computer') {
            setTimeout(makeRandomMove, 300);
        }

        setOptionSquares({});
        return true;
    }

    return (
        <Card className="w-full max-w-lg shadow-2xl">
            <CardContent className="p-2">
                <ReactChessboard
                    position={fen}
                    onSquareClick={onSquareClick}
                    onPieceDragBegin={onPieceDragBegin}
                    onPieceDrop={onPieceDrop}
                    customBoardStyle={{
                        borderRadius: '0.5rem',
                        overflow: 'hidden',
                    }}
                    customSquareStyles={{
                        ...optionSquares,
                        ...rightClickedSquares
                    }}

                />
            </CardContent>
        </Card>
    );
}

