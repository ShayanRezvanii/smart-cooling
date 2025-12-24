import React from "react";
import Header from "./Header";
import NavigationButtom from "../Ui/NavigationButtom";

interface MainLayoutProps {
  children: React.ReactNode;
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className=" bg-neutral-800 min-h-screen flex flex-col justify-between mx-auto w-full">
      <Header />
      {children}
      <div className=" w-full flex justify-center">
        <NavigationButtom />
      </div>
    </div>
  );
}

export default MainLayout;
