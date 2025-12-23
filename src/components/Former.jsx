import React, { useState } from 'react'

const Form = () => {
  const [userName,setUsername] = useState('');
    const submithandler = (e)=>{
       e.preventDefault();
       console.log(userName);
       setUsername('');
    }
  return (
    <div>
      <form onSubmit={(e) =>{
        submithandler(e)}} className='flex flex-column justify-center gap-2 mt-5'>
        <input className='py-3 px-6 border-1 border-black' value={userName} onChange={(e)=>{
          setUsername(e.target.value);
        }} type="text" name='name' placeholder='Enter a name...'/>
        <button className='py-2 px-4 bg-green-700 text-white' type='submit'>Click</button>
      </form>
    </div>
  )
}

export default Form;