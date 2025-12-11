import axios from "axios";
import { useEffect, useState } from "react";

export const useApi = (_url) => {
  const [list,setList] = useState([]);
  // אחראי אם הבקשה בטעינה
  const [isLoading,setIsLoading] = useState(false);
  // יחיל בתוכו אירור במקרה שיש
  const [isError,setIsError] = useState(false);

  useEffect(() => {
    doApi();
  },[])

  const doApi = async() => {
    try{
      setIsLoading(true)
      const {data} = await axios.get(_url);
      setList(data)
      setIsLoading(false)
    }
    catch(err){
      console.log(err)
      setIsError(err)
    }
  }
  return {list,isLoading ,isError}
}