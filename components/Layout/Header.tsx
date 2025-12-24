import { Notification } from "iconsax-reactjs";
import React from "react";

function Header() {
  return (
    <div className=" w-full flex justify-between bg-neutral-800 h-14 p-5">
      <div className=" flex flex-row justify-center gap-3">
        <div className="bg-white rounded-full w-10 h-10"></div>
        <div className="flex flex-col">
          <h1 className=" text-xs text-white font-semibold">HOME-1</h1>
          <h1 className=" text-xs text-white font-light">ID-232112</h1>
        </div>
      </div>

      <div>
        <div className="bg-neutral-600 flex justify-center items-center rounded-full w-10 h-10">
          <Notification className=" text-neutral-400" />
        </div>
      </div>
    </div>
  );
}

export default Header;
