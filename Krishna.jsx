import { useEffect, useState } from "react"
import { Details } from "./Details";


export const Krishna=()=>{
    const API="https://pokeapi.co/api/v2/pokemon?limit=400";
    const[user,setUser]=useState([]);
    const[loading,setLoading]=useState(false);
    const[error,setError]=useState(null);
    const[search,setSearch]=useState("");

    const execution=async()=>{
        try{
            const logo=await fetch(API);
            const data=await logo.json();
            const innerOne=data.results.map(async(curelem)=>{
                const kanha=await fetch(curelem.url);

                const mainData=await kanha.json();
                return mainData;
            })

            const detailResponse=await Promise.all(innerOne);
            console.log(detailResponse);
            setUser(detailResponse);
            setLoading(true);
        }
        catch(error){
            // console.log(error.message);
            setError(error.message);
        }
    }
    useEffect(()=>{
        execution();
    },[]);

    
    if(error){
        return(
            <h1 style={{textAlign:"center"}}>{error}</h1>
        )
    }

    if(!loading){
        return(
            <h1 style={{textAlign:'center'}}>Loading.........</h1>
        )
    }

    const searchData=user.filter((curelem) => 
        curelem.name.toLowerCase().includes(search.toLowerCase())
    );

    return(
        <>
        <div className="searce">
            <input type="search" value={search} placeholder="Search..." onChange={(e)=>setSearch(e.target.value)}/>
        </div>
        <ul>
            {
                searchData.map((curelem)=>{
                    return(
                        <Details key={curelem.id} allData={curelem} />
                    )
                })
            }
        </ul>
        </>
    )
}