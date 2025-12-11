import { useState } from "react";

export const useCounter = (_val) => {
  const [counter,setCounter] = useState(_val);

  const add1 = () => {
    setCounter(counter+1);
  }

  const resetCounter = () => {
    setCounter(0)
  }
// הוק בשונה מקומפונינטה מחזיר משתנים ופונקציות
  return {counter,add1,resetCounter}
}