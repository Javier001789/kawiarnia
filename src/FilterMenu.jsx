function FilterMenu({choseFilter}){

return(
<>

<input  onClick={() => choseFilter("expsesso")}  type="button" value="Expresso" />
<input  onClick={() => choseFilter("Kawa z mlekem")} type="button" value="Kawa z mlekem" />
<input onClick={() => choseFilter("Cold Kawa")} type="button" value="Cold Kawa" />

</>

);
    
}


export default FilterMenu;