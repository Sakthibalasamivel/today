import { useParams } from "react-router-dom";
import img from "../assets/banner.webp";
import { Card } from "./Card";
import { obj2 } from "./Prime1";
import { IoStar } from "react-icons/io5";
export function Navigate() {
  const param = useParams();
  console.log(param);
  return (
    <>
      {obj2.map((val) => {
        if (val.id == param.id) {
          return (
            <>
            <div style={{display:"flex"}}>
            <div style={{flex:"1",position:"relative",left:"20px"}}>
                <img src={val.img1} alt="" className="airpodes" style={{width:"600px",height:"600px"}}/>

            </div>
            <div style={{fontSize:"45px",flex:"1"}}>
                    
                    <p className="saleinnerdivp">{val.title}</p>
                    <p>
                      <IoStar className="star" /> {val.rating}
                    </p>
                    <p className="card">{val.headtitle}</p>
                 
                <h1 className="saleh1" style={{fontSize:"50px"}}>{val.product}</h1>
                <hr className="line" />
                <p className="rate" style={{fontSize:"50px"}}>₹{val.price}</p>
                <p className="delrate">
                  <del>₹{val.del}</del>{" "}
                  <span className="offerrate">{val.offer}% off</span>
                </p>
                </div>
                </div>

             
            </>
          );
        }
      })}
    </>
  );
}
