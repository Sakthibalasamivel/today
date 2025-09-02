import "../Pages/giftingstore.css"
import img from "../assets/giftingstore1.webp"
import img1 from "../assets/giftingstore2.webp"
import img4 from "../assets/giftingstore4.webp"
import img2 from "../assets/giftingstore3.png"
import { Card } from "./Card"
import { obj2 } from "./Prime1"
import { obj } from "./Sales"
// import { Prime } from "./prime"
export function Giftingstore(){
    return(
        <>
        <img src={img} alt="" className="gift1"/>
        <div className="headtitle">
        <h2>Birthdays or Milestones,Family or Friends,Gamers or Fitness Enthusiasts</h2>
        <h1>Give Gifts that Truly Resonates !</h1>
        </div>
        <img src={img1} alt="" className="gift2"/>
        <h2>Gifting Deals</h2>
                 <ul>
                    <li className="litag">All Deals</li>
                     <li className="litag">True Wireless Airbuds</li>
                     <li className="litag">Smart Watches</li>
                     <li className="litag">Speaker And Soundbar</li>
                     <li className="litag">Neckband And Headphones</li>
                 </ul>
              <div className="cards1">
                {obj2.map((val) => (
                  <Card val={val}/>
                ))}
              </div>
              <img src={img2} alt="" className="gift3"/>
              <h2>Choose Your Offer</h2>
         <ul>
            <li className="litag">Extra₹400 Off-Using GRAB400</li>
             <li className="litag">Extra₹300 Off-Using GRAB300</li>
             <li className="litag">Extra₹100 Off-Using GRAB100</li>
         </ul>
      <div className="cards1">
        {obj.map((val) => (
          <Card val={val}/>
        ))}
      </div>
      <img src={img4} alt="" className="gift4"/>
        </>
        
    )
}