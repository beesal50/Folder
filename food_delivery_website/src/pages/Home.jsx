import { useState } from "react";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { categories } from "../constants";
import { food_items } from "../food";

const Home = () => {
  const [categoriesItem, setCategoriesItem] = useState(food_items);
  const [searchedTerm, setSearchedTerm] = useState("");

  const filteredItems = categoriesItem.filter((item) =>
    item.food_name.toLowerCase().includes(searchedTerm.toLowerCase())
  );
  const filterCategory = (category) => {
    if (category === "All") {
      setCategoriesItem(food_items);
      console.log(food_items);
    } else {
      let newList = food_items.filter(
        (item) => item.food_category === category
      );
      setCategoriesItem(newList);
      console.log(newList);
    }
  };

  return (
    <section>
      <Navbar searchedTerm={searchedTerm} setSearchedTerm={setSearchedTerm} />
      <div className="flex w-[87%] mx-auto justify-between mt-10 items-center ">
        {categories.map((item, index) => (
          <div
            key={index}
            onClick={() => filterCategory(item.name)}
            className="border rounded-xl px-6 py-4 flex flex-col justify-center items-center space-y-3 cursor-pointer hover:scale-90 hover:bg-green-600 hover:border-green-600 transition duration-150 ease-in"
          >
            <div className="w-[60px] h-[60px]">{item.image}</div>
            <div>{item.name}</div>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-9 w-[100%] mx-auto mt-10">
        {categoriesItem.map((item, index) => (
          <Card
            key={index}
            name={item.food_name}
            image={item.food_image}
            type={item.food_type}
            price={item.price}
          />
        ))}
      </div>
    </section>
  );
};

export default Home;
