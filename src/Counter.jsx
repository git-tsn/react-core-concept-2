import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0);

    const handleAdd = () => {
        const newCount = count + 1;
        
        if (newCount <= 20) {
            
            setCount(newCount);
        }
        else {
            const message = 'Count Over';
            setCount(message);
        }
    }

    const CountStyle = {
        border: '2px solid yellow'
    }

    return (
        <div style={CountStyle}>
            <h3>Count : {count}</h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    )
}