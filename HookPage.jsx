import React from 'react'
import { useCounter } from '../hooks/useCounter';
import { useApi } from '../hooks/useApi';

const url = "http://fs1.co.il/bus/shop.php"

export default function HookPage() {
  const {counter,add1,resetCounter} = useCounter(7)
  const {list,isLoading,isError} = useApi(url)

  return (
    <div className='container'>
      <h2>Counter:{counter}</h2>
      <button onClick={add1}>Add 1</button>
      <button onClick={resetCounter}>Reset</button>
      <div>
        <h2>List of shop:</h2>
        {isError && <h3 className='text-danger'>There problem, come back later</h3>}
        {isLoading && <h3 className='text-info'>Loading...</h3>}
        <ul>
          {/* במאפ במקום לשים אייטם אפשר לעשות דיסטרקטינג למשתנים */}
          {list.map(({id,name,price}) => {
            return (
              <li key={id}>** {name} - {price} nis</li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
