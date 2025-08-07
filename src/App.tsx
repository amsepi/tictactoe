import React, { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import {
  Board,
  Player,
  checkWinner,
  computeAIMove,
  availableMoves,
} from "./lib/ai";

type Mode = "human-first" | "ai-first";
type Difficulty = "easy" | "normal" | "unbeatable";

const emptyBoard: Board = Array(9).fill(null);

export default function App() {
  const [board, setBoard] = useState<Board>(emptyBoard);
  const [player, setPlayer] = useState<Player>("X"); // human symbol
  const [ai, setAi] = useState<Player>("O");
  const [turn, setTurn] = useState<Player>("X");
  const [mode, setMode] = useState<Mode>("human-first");
  const [difficulty, setDifficulty] = useState<Difficulty>("unbeatable");
  const [winner, setWinner] = useState<Player | "Draw" | null>(null);
  const [anim, setAnim] = useState(false);

  useEffect(() => {
    const res = checkWinner(board);
    if (res) {
      setWinner(res);
    }
  }, [board]);

  useEffect(() => {
    if (winner) return;
    if (turn === ai) {
      const t = setTimeout(() => {
        aiMove();
      }, difficulty === "easy" ? 300 : 450);
      return () => clearTimeout(t);
    }
  }, [turn, ai, winner, difficulty]);

  function reset(newMode?: Mode) {
    const m = newMode ?? mode;
    const humanIsX = m === "human-first";
    const p: Player = humanIsX ? "X" : "O";
    const a: Player = humanIsX ? "O" : "X";
    setBoard([...emptyBoard]);
    setPlayer(p);
    setAi(a);
    setTurn("X");
    setWinner(null);
    setAnim(true);
    setTimeout(() => setAnim(false), 250);
  }

  function humanMove(i: number) {
    if (winner) return;
    if (turn !== player) return;
    if (board[i]) return;

    const next = [...board];
    next[i] = player;
    setBoard(next);
    setTurn(ai);
  }

  function aiMove() {
    if (winner) return;
    const moves = availableMoves(board);
    if (moves.length === 0) return;

    let index = moves[0];

    if (difficulty === "easy") {
      index = moves[Math.floor(Math.random() * moves.length)];
    } else if (difficulty === "normal") {
      // 30% random, otherwise minimax
      if (Math.random() < 0.3) {
        index = moves[Math.floor(Math.random() * moves.length)];
      } else {
        index = computeAIMove(board, ai);
      }
    } else {
      index = computeAIMove(board, ai);
    }

    const next = [...board];
    next[index] = ai;
    setBoard(next);
    setTurn(player);
  }

  const status = useMemo(() => {
    if (winner === "Draw") return "It's a draw!";
    if (winner === player) return "You win! 🎉";
    if (winner === ai) return "Computer wins!";
    return turn === player ? "Your turn" : "Computer thinking…";
  }, [winner, player, ai, turn]);

  const highlight = useMemo(() => {
    if (!winner || winner === "Draw") return [] as number[];
    // find winning line
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (const [a, b, c] of lines) {
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        return [a, b, c];
      }
    }
    return [] as number[];
  }, [board, winner]);

  useEffect(() => {
    // if AI should start, trigger after mount
    if (mode === "ai-first") {
      setPlayer("O");
      setAi("X");
      setTurn("X");
    } else {
      setPlayer("X");
      setAi("O");
      setTurn("X");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!winner && turn === ai && mode === "ai-first" && board.every((c) => c === null)) {
      // AI starts
      const t = setTimeout(() => aiMove(), 350);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <div
        className={clsx(
          "glass rounded-3xl w-full max-w-3xl p-6 md:p-8",
          "shadow-glow"
        )}
      >
        <header className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-6">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl"
              style={{
                background:
                  "linear-gradient(135deg, rgba(124,92,255,0.5), rgba(0,209,255,0.4))",
                boxShadow: "0 10px 30px rgba(124,92,255,0.35)",
              }}
            />
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold">
                T3 Tic Tac Toe
              </h1>
              <p className="text-sm opacity-80">
                Play against a smart computer with a sleek UI
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <span className="badge">You: {player}</span>
            <span className="badge">Computer: {ai}</span>
            <span className="badge">Mode: {mode === "ai-first" ? "AI first" : "You first"}</span>
          </div>
        </header>

        <div className="grid md:grid-cols-[1fr_320px] gap-6">
          <section
            className={clsx(
              "glass rounded-2xl p-4 md:p-6 shadow-inset",
              anim && "fade-in"
            )}
          >
            <BoardView
              board={board}
              onCell={humanMove}
              highlight={highlight}
              disabled={!!winner || turn !== player}
            />
          </section>

          <aside className="flex flex-col gap-4">
            <div className="glass rounded-2xl p-4">
              <h2 className="font-bold text-lg mb-2">Status</h2>
              <p className="text-sm opacity-90">{status}</p>
            </div>

            <div className="glass rounded-2xl p-4">
              <h2 className="font-bold text-lg mb-2">Settings</h2>
              <div className="flex flex-wrap gap-2">
                <button
                  className="btn"
                  onClick={() => {
                    setMode("human-first");
                    reset("human-first");
                  }}
                >
                  You first
                </button>
                <button
                  className="btn"
                  onClick={() => {
                    setMode("ai-first");
                    reset("ai-first");
                  }}
                >
                  AI first
                </button>
                <select
                  className="glass rounded-xl px-3 py-2"
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as Difficulty)
                  }
                >
                  <option value="easy">Easy</option>
                  <option value="normal">Normal</option>
                  <option value="unbeatable">Unbeatable</option>
                </select>
                <button className="btn" onClick={() => reset()}>
                  Reset
                </button>
              </div>
            </div>

            <div className="glass rounded-2xl p-4">
              <h2 className="font-bold text-lg mb-3">How to play</h2>
              <ul className="text-sm opacity-90 list-disc pl-5 space-y-1">
                <li>Get three in a row (horizontally, vertically, or diagonally)</li>
                <li>Choose who goes first and adjust difficulty</li>
                <li>Unbeatable uses minimax; draws are possible</li>
              </ul>
            </div>

            <footer className="text-xs opacity-70 text-center">
              Built with React + TypeScript • Docker deployable
            </footer>
          </aside>
        </div>
      </div>
    </div>
  );
}

function BoardView(props: {
  board: Board;
  onCell: (i: number) => void;
  highlight: number[];
  disabled: boolean;
}) {
  const { board, onCell, highlight, disabled } = props;

  return (
    <div
      className={clsx(
        "grid grid-cols-3 gap-3 md:gap-4",
        disabled && "pointer-events-none opacity-95"
      )}
    >
      {board.map((val, i) => (
        <button
          key={i}
          onClick={() => onCell(i)}
          className={clsx(
            "tile aspect-square text-5xl md:text-6xl font-extrabold",
            highlight.includes(i) &&
              "ring-2 ring-accent2 shadow-glow",
            val === "X" && "text-x",
            val === "O" && "text-o"
          )}
          aria-label={`Cell ${i + 1}`}
        >
          <span className="drop-shadow-sm">{val ?? ""}</span>
        </button>
      ))}
    </div>
  );
}