import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { MdOutlineLocalOffer } from "react-icons/md";
import { CiPizza } from "react-icons/ci";
import { PiHamburger } from "react-icons/pi";
import { CiBowlNoodles } from "react-icons/ci";

export const categories = [
  {
    id: 1,
    name: "All",
    image: <IoHomeOutline className="w-full h-full" />,
  },
  {
    id: 2,
    name: "breakfast",
    image: <MdOutlineFreeBreakfast className="w-full h-full" />,
  },
  {
    id: 3,
    name: "soups",
    image: <TbSoup className="w-full h-full" />,
  },
  {
    id: 4,
    name: "pasta",
    image: <CiBowlNoodles className="w-full h-full" />,
  },
  {
    id: 5,
    name: "main_course",
    image: <MdOutlineLocalOffer className="w-full h-full" />,
  },
  {
    id: 6,
    name: "pizza",
    image: <CiPizza className="w-full h-full" />,
  },
  {
    id: 7,
    name: "burger",
    image: <PiHamburger className="w-full h-full" />,
  },
];
