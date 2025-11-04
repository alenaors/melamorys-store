import dataStore from "../../../data/dataStore";
import CozyItem from "./CozyItem";
import { useSelector } from "react-redux";
import { getSelectedCategory } from "../../../redux/itemsSlice";

const CozyItems = ()=> {
    const shuffledItems = [...dataStore].sort(() => Math.random() - 0.8);
    const selectedCategory = useSelector(getSelectedCategory);
    return (
    <div className="galeryContainer">
         {shuffledItems.filter (item=> {
            if (selectedCategory==="All") return true;
            return selectedCategory===item.category;
         }).map(item => <CozyItem key={item.id} item={item} />)}
    </div>
    )
}
export default CozyItems;