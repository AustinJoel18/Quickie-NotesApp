import React from "react";
import StickyNote2Icon from "@mui/icons-material/StickyNote2";

function Header() {
  return (
    <header>
      <h1>
        <StickyNote2Icon style={{ fontSize: "30px", marginRight: "15px" }} />
        Quickie
      </h1>
    </header>
  );
}

export default Header;
