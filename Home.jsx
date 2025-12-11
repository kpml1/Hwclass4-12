import React,{useContext} from 'react'
import { AppContext } from '../context/AppContext'
import { BsEmojiGrinFill } from "react-icons/bs";

export default function Home() {
  const {counter} = useContext(AppContext)

  return (
    <div className='container'>
      <h2>Home counter:{counter}</h2>
      {/* <BsEmojiGrinFill style={{fontSize:"4em",color:"red"}} /> */}
      <br/>
      <BsEmojiGrinFill style={{fontSize:"40px"}} className='my-icon' />
    </div>
  )
}
