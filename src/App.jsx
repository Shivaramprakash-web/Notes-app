import React, { useState } from 'react'
import { X } from 'lucide-react'

const App = () => {

  const [heading, setHeading] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const SubmitHandler = (e) => {
    e.preventDefault();


    const copyDets = [...task]
    copyDets.push({ heading, details })
    setTask(copyDets)
    


    setHeading('');
    setDetails('');

  }

    const deleteNote =(idx)=>{
     const copyDets =[...task];
    
     copyDets.splice(idx,1)
      setTask(copyDets)
      
    }


  return (
    <div className='h-screen bg-black text-white lg:flex'>

      <form className='flex items-start flex-col lg:w-1/2 p-10 gap-5  '
        onSubmit={(e) => {
          SubmitHandler(e);
        }}>
        <h1 className='font-bold text-3xl'>Add Notes</h1>

        <input type="text" placeholder='Enter the notes heading'
          className='px-5 py-2 border-2 rounded w-full outline-none font-medium' value={heading}
          onChange={(e) => {
            setHeading(e.target.value);

          }} />

        <textarea type="text" placeholder='Write details'
          className='px-5 py-2 h-50 border-2 rounded w-full outline-none font-medium' value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }} />

        <button className='border-2 bg-white text-black px-5 py-2 w-full outline-none'>Add Notes</button>
      </form>
      <div className='p-10 lg:border-l-2 lg:w-1/2'>
        <h1 className='font-bold text-3xl'>Your Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {task.map((elem, idx) => {
            return <div key={idx} className='relative bg-[url("https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png")] bg-cover h-55 w-40 text-black p-4 rounded-3xl'>
              <h1 className='absolute top-4  right-6 cursor-pointer active:scale-75' onClick={()=>{
                  deleteNote(idx)
              }}><X /></h1>
              <h2 className='leading-tight text-xl font-bold mt-3'>{elem.heading}</h2>
              <p className='mt-3 leading-tight font-medium'>{elem.details}</p>
            </div>

          })}

        </div>
      </div>
    </div>
  )
}

export default App