import authorImg from "../photo/author.png";
import { Link } from "react-router-dom";


export default function HomePage() {
    return <div className="homeWrapper">
    <div className="mainContainer">
       <div className="textContainer">
        <h2 className="header">Welcome to Melamori’s Corner</h2>
        <p>Hi, I’m Melamori! I create cozy, beautiful pieces for your home—unique décor and handmade treasures in soft, natural shades. Every item is made with care, bringing warmth and charm to your space.

Explore my collection and let your home feel a little more like you.</p>
<Link to="/shop">
          <button className="toShopButton">To the Shop</button>
        </Link>
        </div>
        <img src={authorImg} className="authorImg"/>
        
        </div>
        <div className="line"></div>
        <div className="lineTwo"></div>
        <div className="lineThree"></div>
        </div>
  }