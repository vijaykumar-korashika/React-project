import React from "react";
import Developer from "../Developer";
import Testers from "./Testers";
import {Data} from "./Testers" ;    // here using the Named export 
import "./App.css";
import Arraytopic from "./Arraytopic";
import ObjectTopic from "./ObjectTopic";




const App = () => {
  return (
    <div>
      <Developer />
      <Testers />
      <Data />
      <Arraytopic />
      <ObjectTopic />
    </div>
  )
}

export default App















 
