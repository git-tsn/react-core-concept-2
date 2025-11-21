
// Event Handler way-1

export default function Button() {
    
    const handleClickEvent1 = () => {
        alert('Hanlde 1 button is Clicked!');
    }

    return (
        <button onClick={handleClickEvent1}>Click Me Event Handle 1</button>
    );
}