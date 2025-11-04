import Filter from "./Filter";
const AllCategories = ()=> {
    return (
        <div className="filterWrapper">
    <div className="filterContainer">
        {["Vases", "Interior Toys", "Lamps", "Painting", "All"].map(category=><Filter key={category} category={category}/>)}
  
    </div>
    </div>
    )
}
export default AllCategories;