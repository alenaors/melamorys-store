import { useDispatch, useSelector } from "react-redux";
import { filterCategory, getSelectedCategory } from "../../../redux/itemsSlice";
const Filter = ({category})=> {
    const dispatch = useDispatch();
    const selectedCategory = useSelector(getSelectedCategory);

    return(
        <div>
            <p  onClick= {()=>{dispatch(filterCategory(category))}} className={selectedCategory===category?"CategoryBtn SelectedCategoryBtn": "CategoryBtn"} >{category}</p>
        </div>
    )
}
export default Filter;