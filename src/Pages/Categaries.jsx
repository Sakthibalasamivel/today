import { obj3 } from "./categaries1";

// import img from "../assets/categaries1.webp"
export function Categaries(){
    return(
        <>
        <h1>Shop by Categories</h1>
        <div className="categaries">
        {
            obj3.map((val)=>(
        <>
        
        <div>
            <img src={val.img} alt="" className="categariesimg"/>
            <p style={{width:"100px",textAlign:"center"}}>{val.name1}</p>
        </div>
        
        </>
        ))
        }
        </div>
        
        </>
    )
}