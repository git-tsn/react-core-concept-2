import { useState } from "react";
import { sculptureList } from './data';



export default function Gallery() {
    const [index, setIndex] = useState(0);
    const isHave = index < sculptureList.length - 1;

    const handleClickImage = () => {
        if (isHave) {
            setIndex(index + 1);
        }
        else {
            setIndex(0);
        }
    }

    let sculpture = sculptureList[index];

    const DivStyle = {
        backgroundColor: 'tomato',
        color: 'black',
        padding: '50px',
        display: 'flex',
        flexDirection: 'column',
        border: '2px solid red',
        gap: '20px',
        alignItems: 'center'
    }

    return (
        <div style={DivStyle}>
            <h2>{sculpture.name}</h2>
            <p>Artist : {sculpture.artist}</p>
            <img src={sculpture.url} alt={sculpture.alt} />
            <button onClick={handleClickImage}>Next Image</button>
        </div>
    )
}