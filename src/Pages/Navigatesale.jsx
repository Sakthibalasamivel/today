import { useParams } from "react-router-dom"
import { obj } from "./Sales";
import { IoStar } from "react-icons/io5";

export function Navigatesale(){
    const params=useParams();
    console.log(params)
    return(
        <>
        {
            obj.map((val)=>
            {
                if(params.id==val.id){
                    return(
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
                    )
                }
            })
        }
        </>
    )
}