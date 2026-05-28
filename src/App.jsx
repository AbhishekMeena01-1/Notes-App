import  { useState } from 'react'

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler=(e)=>{
    e.preventDefault()
    const copyTask=[...task];

    copyTask.push({title,details})
    setTask(copyTask)
   
    
    setTitle('')
    setDetails('') 
  }
  const deleNote =(idx) =>{
    const copyTask =[...task];

    copyTask.splice(idx,1)

    setTask(copyTask  )
  }
  return (
    <div className='bg-black h-screen lg:flex text-amber-50'>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className='flex lg:w-1/2 flex-col items-start gap-4 p-10  '>
        <h1 className='text-4xl font-bold text-amber-700'>Add Notes</h1>

{/* first input */}
        <input 
        type='text'
         placeholder='Enter Notes heading'
         className='px-5 py-2 w-full font-medium outline-none border-2 rounded text-emerald-200 '
         value={title}
         onChange={(e)=>{
          setTitle(e.target.value)
          
         }}
         />
         {/* Second input */}
        <input
        type='text'
        placeholder='write Details'
         className='px-5 py-2 w-full h-32 flex items-start flex-row border-2 outline-none  rounded  text-emerald-200'
        
        value={details}
         onChange={(e)=>{
          setDetails(e.target.value)
         }}
        >
        </input>
        <button  className='bg-white active:scale-90 w-full font-medium outline-none  text-black px-5 py-2 rounded '>Add Notes</button>  
        </form>
        <div className=' lg:w-1/2  border-l-2 p-10'>
        <h1 className=' text-4xl font-bold text-blue-400'>Write Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto '>
          {task.map(function(elem,idx){

          return <div key={idx} className=" relative h-52 justify-between flex flex-col items-start w-40  bg-cover rounded text-black px-4 pb-4 pt-9 bg-[url('https://i.pinimg.com/736x/8b/12/da/8b12daec589c7d4dc52c4066521314eb.jpg')] ">
          <div>
            <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
         <p className='mt-3 leading-tight text-sm font-semibold text-gray-600 overflow-auto max-h-24 pr-1'>
  {elem.details}
</p>
          </div>
           <button onClick={() =>{
           deleNote(idx)
           }}
            className='w-full cursor-pointer active:scale-95 bg-red-600 text-white  font-bold rounded-2xl '>Delete</button>
           </div>
})}

         </div>
        </div>
    </div>
  )
}

export default App
