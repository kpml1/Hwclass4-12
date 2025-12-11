import React,{useContext} from 'react'
import { AppContext } from '../context/AppContext'

export default function ContextPage() {
  const {user,counter,setCounter} = useContext(AppContext)
  return (
    <div className='container'>
      <h3>User: {user}</h3>
      <h3>Counter:{counter}</h3>
      <button onClick={() => {
        setCounter(counter + 1)
      }}>Add 1</button>
    </div>
  )
}
