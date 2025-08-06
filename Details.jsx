import './details.css';
export const Details=({allData})=>{
    return(
        <>
        <li>
            <figure>
                <img src={allData.sprites.front_default} alt="" />
            </figure>
            <h1>{allData.name}</h1>
            <div>
                {
                    allData.types.map((curelem)=>curelem.type.name).join(", ")
                }
            </div>
            <div>
                <p>
                    <span>Height:</span>{allData.height}
                </p>
                <p>
                    <span>Weight:</span>{allData.weight}
                </p>
                <p>
                    <span>speed:</span>{allData.stats[5].base_stat}
                </p>
            </div>
                
        </li>
        </>
    )
}