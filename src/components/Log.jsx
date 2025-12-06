export default function Log({turn}) {
    return (
        <ol id="log">
            {turn.map((turn, index) => (
                <li key={index}>{turn.player} selected {turn.square.row}, {turn.square.col}</li>
            ))}
        </ol>
    )
}