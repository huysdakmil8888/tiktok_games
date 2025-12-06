import { useState } from 'react';

export default function PlayerBoard({ onSelectSquare, board }) {

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-800 to-zinc-900 flex items-center justify-center p-8">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl shadow-2xl p-8 border-2 border-gray-700">
                {/* Game Board */}
                <div className="inline-block bg-slate-700 p-4 rounded-2xl shadow-xl">
                    {board.map((row, rowIndex) => (
                        <div key={rowIndex} className="flex">
                            {row.map((cell, cellIndex) => (
                                <button
                                    key={cellIndex}
                                    onClick={() => onSelectSquare(rowIndex, cellIndex)}
                                    disabled={cell !== null}
                                    className={`
                                        w-24 h-24 m-1 
                                        bg-gradient-to-br from-slate-600 to-slate-700
                                        rounded-xl shadow-lg
                                        flex items-center justify-center
                                        text-4xl font-bold
                                        transition-all duration-300
                                        hover:scale-105 hover:shadow-2xl hover:from-slate-500 hover:to-slate-600
                                        active:scale-95
                                        border border-slate-500
                                        ${cell ? 'text-cyan-400' : 'text-slate-400'}
                                    `}
                                >
                                    {cell || ''}
                                </button>
                            ))}
                        </div>
                    ))}
                </div>

                {/* Reset Button */}
                <div className="text-center mt-8">
                    <button
                        onClick={() => setBoard([
                            [null, null, null],
                            [null, null, null],
                            [null, null, null],
                        ])}
                        className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-2xl hover:from-cyan-400 hover:to-blue-400 transform hover:scale-105 transition-all duration-300"
                    >
                        🔄 Reset Game
                    </button>
                </div>
            </div>
        </div>
    )
}