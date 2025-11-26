import { FaCanadianMapleLeaf } from "react-icons/fa";
import { GiChickenOven } from "react-icons/gi";

const Card = ({ name, price, image, type }) => {
  return (
    <div className="bg-zinc-800 p-3 space-y-2 rounded-xl">
      <div className="w-[250px] h-[230px] rounded overflow-hidden">
        <img
          className="rounded w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          src={image}
          alt="Photo"
        />
      </div>

      <h2 className="text-xl font-semibold">{name}</h2>
      <div className="flex justify-between">
        <h3 className="text-green-400">
          Rs <span>{price}</span>/-
        </h3>
        <div className="flex gap-2 items-center text-green-400">
          {type === "veg" ? (
            <span>
              <FaCanadianMapleLeaf />
            </span>
          ) : (
            <span>
              <GiChickenOven />
            </span>
          )}
          <span className="text-sm">{type}</span>
        </div>
      </div>
      <div>
        <button className="border w-full rounded py-2 hover:bg-green-600 transition-colors 300 cursor-pointer hover:border-green-600">
          Add to dish
        </button>
      </div>
    </div>
  );
};

export default Card;
