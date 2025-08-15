
"use client";

import { Icons } from "./icons";
import { cn } from "@/lib/utils";

const initialBoard = [
  ['bR', 'bN', 'bB', 'bQ', 'bK', 'bB', 'bN', 'bR'],
  ['bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP', 'bP'],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  [null, null, null, null, null, null, null, null],
  ['wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP', 'wP'],
  ['wR', 'wN', 'wB', 'wQ', 'wK', 'wB', 'wN', 'wR'],
];

const pieceMap: { [key: string]: (props: React.SVGProps<SVGSVGElement>) => JSX.Element } = {
  'bR': Icons.blackRook,
  'bN': Icons.blackKnight,
  'bB':Icons.blackBishop,
  'bQ': Icons.blackQueen,
  'bK': Icons.blackKing,
  'bP': Icons.blackPawn,
  'wR': Icons.whiteRook,
  'wN': Icons.whiteKnight,
  'wB': Icons.whiteBishop,
  'wQ': Icons.whiteQueen,
  'wK': Icons.whiteKing,
  'wP': Icons.whitePawn,
};

export function Chessboard() {
  return (
    <div className="grid grid-cols-8 grid-rows-8 aspect-square w-full max-w-lg shadow-2xl rounded-md overflow-hidden border">
      {initialBoard.map((row, rowIndex) =>
        row.map((piece, colIndex) => {
          const isLight = (rowIndex + colIndex) % 2 !== 0;
          const PieceComponent = piece ? pieceMap[piece] : null;

          return (
            <div
              key={`${rowIndex}-${colIndex}`}
              className={cn(
                "flex items-center justify-center aspect-square transition-colors",
                isLight ? "bg-secondary" : "bg-primary/20",
                "hover:bg-primary/40 cursor-pointer"
              )}
            >
              {PieceComponent && <PieceComponent className="w-4/5 h-4/5" />}
            </div>
          );
        })
      )}
    </div>
  );
}
