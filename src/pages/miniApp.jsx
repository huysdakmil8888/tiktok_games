import Player from '../components/player';
import PlayerBoard from '../components/playerBoard';
import { useState } from 'react';
import Log from '../components/log';
import { winningCombinations } from '../components/winning-combination';
import Winner from '../components/winner';
import { useMemo } from 'react';

function MiniApp() {
  const [gameTurn, setGameTurn] = useState([]);
  const [board, setBoard] = useState([
      [null, null, null],
      [null, null, null],
      [null, null, null],
  ]);
  const setCurrentPlayer = () => {
    let currentPlayer = 'X';
    if (gameTurn.length > 0 && gameTurn[0].player === 'X') {
      currentPlayer = '0';
    }
    return currentPlayer;
  }
  const currentPlayer = setCurrentPlayer();
  const [winner, setWinner] = useState(null);

  const onSelectSquare = (rowIndex, cellIndex) => {
      const newBoard = board.map(row => [...row]);
      newBoard[rowIndex][cellIndex] = newBoard[rowIndex][cellIndex] === null ? currentPlayer : null;
      setBoard(newBoard);
      handleSetActivePlayer(currentPlayer, rowIndex, cellIndex);
      // define winner
      for (const combination of winningCombinations) {
        const [a, b, c] = combination;
        if (newBoard[a.row][a.col] && newBoard[a.row][a.col] === newBoard[b.row][b.col] && newBoard[a.row][a.col] === newBoard[c.row][c.col]) {
          setWinner(newBoard[a.row][a.col]);
          break;
        }
      }
  }

  const handleSetActivePlayer = (rowIndex, cellIndex) => {
    setGameTurn((prev) => {
      const updateTurn = [{square: {row: rowIndex, col: cellIndex}, player: currentPlayer},
      ...prev];
      return updateTurn;
    });
  }
  const resetWinner = () => {
    setWinner(null);
  }
  return (
    <div className="min-h-screen bg-linear-to-br from-purple-500 via-pink-500 to-red-500 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
            🎮 Player Dashboard
          </h1>
        </div>

        {/* Players Container */}
        {winner && <Winner winner={winner} setWinner={resetWinner}/>}
        {!winner && <div className="flex flex-col items-center justify-center space-y-6">
          <Player name="Player 1" initialSymbol="X" highlighted={currentPlayer === 'X'}/>
          <Player name="Player 2" initialSymbol="0" highlighted={currentPlayer === '0'}/>
        </div>}
        <div>
          <PlayerBoard onSelectSquare={onSelectSquare} board={board}/>
        </div>
        <Log turn={gameTurn}/>


      </div>
    </div>
  );
}

export { MiniApp };