import { useState } from 'react';
import './App.css'
import CoffeeList from './CoffeeList';
import FilterMenu from './FilterMenu';
function App() {
  const coffeeData = [
    { id: 1, name: "Expresso", typ: "Expresso", opis: "Mala kawa", nowosc: true },
    { id: 2, name: "Kawa z mlekem", typ: "Kawa z mlekem", opis: "Duża kawa", nowosc: true },
    { id: 3, name: "Capuchino", typ: "Capuchino", opis: "Duża kawa", nowosc: false },
    { id: 4, name: "Cold Kawa", typ: "Cold Kawa", opis: "Mala kawa", nowosc: true },
  ];

  const [chosenFilter, setChosenFilter] = useState("all")

  function handleFiltresChoice(type) {
    console.log("stan zmiany na" + type)
    setChosenFilter(type)
  }
  function filtereData() {
    const newData = coffeeData.filter((coffee) => coffee.typ === chosenFilter)
    return newData;
  }


  return (

    <>
      <h1>Menu Kawirni</h1>
      <FilterMenu choseFilter={handleFiltresChoice} />
      <CoffeeList list={filtereData()} />
    </>
  )
}


export default App
