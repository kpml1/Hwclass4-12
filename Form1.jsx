import React from 'react'
import { useForm } from 'react-hook-form'

export default function Form1() {
  const { register, handleSubmit, formState: { errors }, getValues } = useForm();

  const onSub = (data) => {
    // נמחוק את המאפיין שבצד שרת יהיה אסור לשלוח
    delete data.email2
    console.log(data);
  }

  return (
    <div className='container'>
      <h1>Form order</h1>
      <form onSubmit={handleSubmit(onSub)} className='col-md-6'>
        <label>Name:</label>
        <input {...register("user",{required:true,minLength:2})} type="text" className='form-control'/>
        {errors.user && <small>* Name not valid (min 2 chars)</small>}
        <label>Email:</label>
        <input {...register("email",{required:true,pattern:/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i})} type="email" className='form-control'/>
        {errors.email && <small>* Email not valid</small>}
        <label>Email again:</label>
        <input {...register("email2",{required:true,validate:val => val == getValues("email")})}  type="email" className='form-control'/>
        {errors.email2 && <small>* Emails not match</small>}
        <label>Choose cake:</label>
        <select {...register("cake",{required:true,minLength:2})} className='form-select'>
          <option value="">Choose a cake...</option>
          <option value="vanila">Vanila cake</option>
          <option value="choclate">Choclate cake</option>
          <option value="lemon">Lemon cake</option>
        </select>
        {errors.cake && <small>* Choose a cake</small>}
        <button className='btn btn-dark mt-4'>Order</button>
      </form>
    </div>
  )
}
