

import React, { useState } from 'react'

const ControlledComponent1 = () => {

    const [fname, setfname] = useState('');
    const [lname, setlname] = useState('');
    const [review, setReview] = useState('');

    const changeFname = (e) =>{
        setfname(e.target.value)
    }

    const changeLname = (e) =>{
        setlname(e.target.value)
    }

    const changeReview = (e) =>{
        setReview(e.target.value)
    }

    const handleSubmit = (e) =>{
        alert (`${fname} ${lname} and review : ${review}`);
        e.preventDefault();
    }
  return (
   

    <div onSubmit={handleSubmit}>
        <form >
            First Name :<input type = "text" className='border-2 border-solid border-black' 
            value = {fname} onChange={changeFname} name = 'firstname'/>
            <br/>
            Last Name: <input type = "text" className='border-2 border-solid border-black'
            value={lname} onChange={changeLname} name='lastname'/>
            <br/>
            Write Review: <textarea className='border-2 border-solid border-black' 
            value = {review} onChange={changeReview} name = 'review'></textarea >
            <br/>
            <button>Submit Form</button>
        </form>
      
    </div>
  )
}

export default ControlledComponent1
