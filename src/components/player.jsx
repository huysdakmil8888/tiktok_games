import { useState } from 'react';

export default function Player({ name, initialSymbol = '🎮', highlighted = false }) {
    const [isEditing, setIsEditing] = useState(false);
    const [playerName, setPlayerName] = useState(name);
    const handleEdit = () => {
        setIsEditing(prev => !prev);
    }
    const handleSetName = (e) => {
        setPlayerName(e.target.value);
    }
    
    return (
        <div className={`bg-yellow border border-yellow-200 rounded-xl shadow-lg p-6 mb-4 w-full max-w-md transform transition-all duration-300 hover:shadow-2xl hover:scale-105 ${highlighted && 'bg-green-500'}`}>
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                    <span className="text-4xl">{initialSymbol}</span>
                    {isEditing ? (
                        <input 
                            type="text" 
                            value={playerName}
                            onChange={handleSetName}
                            className="flex-1 px-4 py-2 border-2 border-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 text-lg font-semibold"
                            autoFocus
                        />
                    ) : (
                        <h2 className="text-2xl font-bold text-gray-800">{playerName}</h2>
                    )}
                </div>
                <button 
                    onClick={handleEdit}
                    className={`ml-4 px-6 py-2 rounded-lg font-semibold transition-all duration-300 transform hover:scale-110 ${
                        isEditing 
                            ? 'bg-green-500 hover:bg-green-600 text-black' 
                            : 'bg-blue-500 hover:bg-blue-600 text-black'
                    }`}
                >
                    {isEditing ? '✓ Save' : '✏️ Edit'}
                </button>
            </div>
        </div>
    )
}