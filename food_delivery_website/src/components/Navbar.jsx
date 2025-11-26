import React, { useState } from "react";
import { IoFastFood } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { HiOutlineShoppingBag } from "react-icons/hi";

const Navbar = ({ searchedTerm, setSearchedTerm }) => {
  // const [searchBar, setSearchBar] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(searchedTerm);
  };

  return (
    <div className="h-[10vh] flex justify-between items-center px-20 py-6 bg-zinc-900">
      <div className="flex justify-center items-center">
        <IoFastFood className="text-3xl " />
      </div>
      <div>
        <form
          onSubmit={handleSubmit}
          className="flex space-x-3 items-center border rounded-xl w-[50vw] px-4 py-1.5"
        >
          <span className="text-2xl">
            <CiSearch />
          </span>
          <input
            value={searchedTerm}
            onChange={(e) => setSearchedTerm(e.target.value)}
            className="w-full focus:outline-none text-zinc-200 text-xl"
            placeholder="Search your dish"
            type="text"
          />
        </form>
      </div>
      <div className="w-[50px] flex justify-center items-center relative">
        <span className="absolute -top-2 right-0 font-semibold ml-20">0</span>
        <HiOutlineShoppingBag className="text-3xl" />
      </div>
    </div>
  );
};

export default Navbar;
