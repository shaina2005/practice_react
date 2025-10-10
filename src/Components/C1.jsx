import React from "react";
import C2 from "./c2";

function C1() {
  return (
    <div>
      <div>Component 1</div>
      <div>
        {" "}
        c2 : <C2 />
      </div>
    </div>
  );
}

export default C1;
