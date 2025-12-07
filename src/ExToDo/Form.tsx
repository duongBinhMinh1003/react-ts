import React, { useState } from 'react'
import { I_PropsForm, I_Todo } from './interface';
const { customAlphabet } = require('nanoid');
export default function Form({handleAddTodo}:I_PropsForm) {
  const [title,setTitle] = useState<string>("")
  const handleChangTitle = (e:React.ChangeEvent<HTMLInputElement>)=>{
    console.log('e target: ', e.target);
    let {value} = e.target
    console.log('value: ', value);
    setTitle(value)
  }
  let handleSubmit = ()=>{
    const nanoid = customAlphabet("6789", 2);
    let todo:I_Todo = {
      id:Number.parseInt(nanoid()) ,
      title:title,
      isCompleted:false,
    };
    handleAddTodo(todo)
  }
  return (
    <div className='py-5 d-flex'>
      <input id='ipTitle' name='titleInput' onChange={handleChangTitle}  value={title} type="text" className='form-control' placeholder='write title to do' />
     
      <button onClick={handleSubmit} className=' btn btn-danger'>Add</button>
    </div>
  )
}
