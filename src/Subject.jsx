import { useContext } from "react";
import { sc } from "./Subject";

function Student() {
  const data = useContext(sc);

  return (
    <>
      <h1>Value from Context: {data}</h1>
    </>
  );
}

export default Student;
