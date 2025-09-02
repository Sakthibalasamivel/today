import img1 from "../assets/banner2.webp";
import { IoStar } from "react-icons/io5";
import { obj2 } from "./Prime1";
import { Card } from "./Card";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Navigate } from "./Navigate";
export function Prime() {
 
  const navigate=useNavigate()

  return (
    <>
    
      <h1>Explore Prime Series</h1>
      <img src={img1} alt="" className="banner2" />
      <h1>Big Deals</h1>
      <ul>
        <li className="litag">All Deals</li>
        <li className="litag">True Wireless Airbuds</li>
        <li className="litag">Smart Watches</li>
        <li className="litag">Speaker And Soundbar</li>
        <li className="litag">Neckband And Headphones</li>
      </ul>
      
      <div className="cards1">
        {obj2.map((val, i) => (
          <>
            <div>
              {
                // if(i==1){
                <>
                  {/* <div onClick={`/nav/${id}`}> */}
                  <div onClick={()=>(navigate(`/nav/${val.id}`))}>
                    <Card val={val} i={i} />
                    </div>
                  
                </>

                // }
              }
            </div>
          </>
        ))}
      </div>
    </>
  );
}
