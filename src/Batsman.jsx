import { useState } from "react"

export default function Batsman() {
    const [runs, setRuns] = useState(0)
    const [sixes, setSixes] = useState(0)
    const [fours, setFours] = useState(0)

    const handleSingle = () => {
        const updateRun = runs + 1;
        setRuns(updateRun);
    }

    const handleFour = () => {
        handleFours()
        const updateRun = runs + 4;
        setRuns(updateRun);
    }

    const handleSix = () => {
        handleSixes()
        const updateRun = runs + 6;
        setRuns(updateRun)
    }

    const handleSixes = () => {
        const updateSixes = sixes + 1;
        setSixes(updateSixes);
    }
    const handleFours = () => {
        const updateFours = fours + 1;
        setFours(updateFours);
    }

    const DivStyle = {
        backgroundColor: 'tomato',
        color: 'black',
        padding: '50px',
        display: 'flex',
        flexDirection: 'column',
        border: '2px solid red',
        gap: '10px',
        alignItems: 'center'
    }
    const btnStyle = {
        color: 'lightgreen',
        backgroundColor: 'darkblue'
    }

    return (
        <div style={DivStyle}>
            <h3>Player : Bangla Batsman</h3>
            <p><small>Total Six : {sixes}</small></p>
            <p><small>Total Four : {fours}</small></p>
            <h2>Score : {runs}</h2>
            <button style={btnStyle} onClick={handleSix}>Six</button>
            <button style={btnStyle} onClick={handleFour}>Four</button>
            <button style={btnStyle} onClick={handleSingle}>Single</button>
        </div>
    )
}