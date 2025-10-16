import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import React from "react";

interface DefaultLayoutProps {
  children?: React.ReactNode;
}

const DefaultLayout = ({ children }: DefaultLayoutProps) => {
  return (
    <>
      <Nav />
      <div className="main-content">{children}</div>
      <Footer />
    </>
  );
};

export default DefaultLayout;
