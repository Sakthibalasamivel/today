// import img from "../assets/airpodes311.webp"
import { IoStar } from "react-icons/io5";
import { obj } from "./Sales";
import { useNavigate } from "react-router-dom";
export function Sale(){
    const navi=useNavigate()
    
    return(
        <>
        <h1>Sales is live</h1>
         <div className="cards1" >
        {
        obj.map((val,i)=>(
        <>
        <div className="sale" key={i} onClick={()=>(navi(`/sakthi/${val.id}`))}>
        <div className="salediv">
            <div className="round">
                <div className="round1"></div>
                <div className="round2"></div>
                <p className="roundtext">{val.circletext}</p>
            </div>
            <div className="airpodesdiv">
           <img src={val.img} alt="" className="airpodes"/>
            </div>
            <div className="saleinnerdiv">
            <p className="saleinnerdivp">{val.title}</p>
            </div>
            <div className="sidiv">
            <p><IoStar className="star"/> {val.rating}</p>
            </div>
            <div className="carddiv">
            <p className="card">{val.headtitle}</p>
            
            </div>
        </div>
        <h1 className="saleh1">{val.product}</h1>
        <hr className="line"/>
        <p className="rate">₹{val.price}</p>
        <p className="delrate"><del>₹{val.del}</del>    <span className="offerrate">{val.offer}% off</span></p>
        </div>
        
        </>
              
                    ))
                }
                </div>
                </>
    )
}