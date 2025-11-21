
import './App.css'
import Button  from './Button1';
import Toolbar from './EventHandler';
import Counter from './Counter';
import Batsman from './Batsman';
import Gallery from './Gallery';

function App() {

  function handleClick() {
    alert('Button 1 clicked!');
  }

  const handleClick3 = () => {
    alert('Button 3 clicked!');
  }

  const handleAdd = (num1, num2) => {
    const sum = num1 + num2;
    alert(`The sum of the 2 numbers is : ${sum}`);
  }

  return (
    <>
      <h3>Vite + React</h3>


      {/* 1 ta way holo upore function ceclare kore ekhane call kore use kora */}
      <button onClick={handleClick}>Click Me 1</button>



      {/* 2 no way holo direct ei html er vitorei function create kore take call kore kaj kora */}
      <button onClick={function handleClick2() {
        alert('Button 2 clicked!')
      }}>Click Me 2</button>

      {/* 3 no way holo arrow function use kore ekhane call kore use kora */}
      <button onClick={handleClick3}>Click Me 3</button>

      <button onClick={() => alert('Button 4 clicked')}>Click Me 4</button>

      {/* Perameter soho function call korar process */}
      <button onClick={() => handleAdd(5,5,)}>Click to Add</button>

      <button onClick={(num1,num2) => {
        num1 = 10, num2 = 2;
        const sub = num1 - num2;
        alert(`The substraction of 2 numbers is : ${num1 - num2}`)
      }}>Click ro Subtract</button>


      <Button></Button>

      <h1>Event handle Reading props</h1>
      <Toolbar></Toolbar>


      <h1>Counter Showing</h1>
      <Counter></Counter>


      <h1>Bangladesh Players</h1>
      <Batsman></Batsman>

      <h1>Showing Sculpture</h1>
      <Gallery></Gallery>
    </>
  )
}

export default App
