import { FaBorderAll } from "react-icons/fa6";
import { GiMeal } from "react-icons/gi";
import { CiBowlNoodles } from "react-icons/ci";
import { LuSoup } from "react-icons/lu";
import { GiHotMeal } from "react-icons/gi";
import { FaPizzaSlice } from "react-icons/fa6";
import { GiHamburger } from "react-icons/gi";

export const categories = [
    {
      id:1,
      name:"all",
      icon:<FaBorderAll className="w-[60px] h-[60px] text-green-600" />,
    },
    {
      id:2,
      name:"soups",
      icon:<LuSoup className="w-[60px] h-[60px] text-green-600" />,
    },
    {
      id:3,
      name:"pasta",
      icon:<CiBowlNoodles className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
      id:4,
      name:"breakfast",
      icon:<GiMeal className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
      id:5,
      name:"pizza",
      icon:<FaPizzaSlice className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
      id:6,
      name:"main_course",
      icon:<GiHotMeal 
      className="w-[60px] h-[60px] text-green-600"/>,
    },
    {
      id:7,
      name:"burger",
      icon:<GiHamburger className="w-[60px] h-[60px] text-green-600" />,
    }
  ]
export default categories
