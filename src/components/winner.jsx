export default function Winner({ winner, setWinner }) {
    const handleReset = () => {
        setWinner(null);
    }
    return (
        <div className="text-2xl font-bold text-gray-800">
            <h2 className="text-2xl font-bold text-gray-800">Winner: {winner}</h2>
            <button className="bg-blue-500 hover:bg-blue-600 text-black px-4 py-2 rounded-lg" onClick={handleReset}>Reset</button>
        </div>
    )
}