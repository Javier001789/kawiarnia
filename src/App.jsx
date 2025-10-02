import './App.css'
import CoffeeList from './CoffeeList';
function App() {
  const coffeeData = [
    { id: 1, name: "Expresso", typ: "Expresso", opis: "Mala kawa", nowosc: true },
    { id: 2, name: "Kawa z mlekem", typ: "Kawa z mlekem", opis: "Duża kawa", nowosc: true },
    { id: 3, name: "Capuchino", typ: "Capuchino", opis: "Duża kawa", nowosc: false },
    { id: 4, name: "Cold Kawa", typ: "Cold Kawa", opis: "Mala kawa", nowosc: true },
  ];

  return (
    <>
      <h1>Menu Kawirni</h1>
      <CoffeeList list={coffeeData}/>
    </>
  )
}


export default App
