import "./CoffeeCard.css"
function CoffeeCard({name, typ, opis, nowosc}) {
    return (

        <div className="coffee-card">
            <h2>{name}</h2>
            <h3>{typ}</h3>
            <p>{opis}</p>
            <p>{nowosc}</p>
        </div>

    );
}




export default CoffeeCard