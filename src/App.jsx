import React from "react";
import {Route, Routes} from "react-router-dom";
import Signup from "./components/auth/Signup";
import Career from "./Career";

const App = () => {
  return (
   <>
   <Routes>
<Route path="/" element={<Signup/>} />
<Route path="career" element={<Career/>} />
    
   </Routes>
   </>
  );
};

export default App;
