import CoffeeCard from "./CoffeeCard";
import "./CoffeeList.css"

function CoffeeList({ list }){
    return(
        <div className="coffee-list">
        {list.map(
          (coffee) => (
            <CoffeeCard key={coffee.id} name={coffee.name} typ={coffee.typ} opis={coffee.opis} nowosc={coffee.nowosc} />
          )
        )}
      </div>
    )
}
export default CoffeeList;