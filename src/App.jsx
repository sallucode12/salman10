import React, { useState } from 'react'

const App = () => {
  const [Title, setTitle] = useState("")
  const [Detail, setDetail] = useState("")
  const [total, settotal] = useState([])
  const submeted = (e) => {
    e.preventDefault()

    const copyTask = [...total];
    copyTask.push({ Title, Detail })

    settotal(copyTask)
    setDetail("")
    setTitle("")
  }
  const deletenote = (idx) => {
    const copyTask = [...total];
    copyTask.splice(idx, 1)
    settotal(copyTask)
  }
  return (
    <div className='bg-black h-screen lg:flex text-white overflow-auto'>
      <form onSubmit={(e) => {
        submeted(e)
      }} className='flex  flex-col lg:w-1/2 gap-6 rounded items-start p-10'>
        <h1 className=' text-4xl font-bold'>ADD NOTE  </h1>
        <input type="text" placeholder='ENTER THE HEADING' className='px-5 py-2 border-2 w-full font-medium outli  rounded' value={Title}
          onChange={(e) => {
            setTitle(e.target.value)
          }} />
        <textarea className="px-5 py-2 border-2 h-32 w-full font-medium flex-row outline-none rounded" id="" placeholder='ENTER THE NOTES THAT DO U WANTS' value={Detail}
          onChange={(e) => {
            setDetail(e.target.value)
          }}></textarea>
        <button className='px-5 py-2  w-full font-medium text-black active:scale-75 active:bg-red-600 active:text-white bg-white outline-none rounded'>ADD NOTE</button>
      </form>
      <div className="p-10 lg:w-1/2 lg:border-l-2">
        <h1 className=' text-4xl font-bold'>YOUR NOTE  </h1>
        <div className="flex  flex-wrap p-5 gap-5 items-start justify-start mt-5 overflow-auto h-full ">
          {total.map(function (elem, idx) {
            return <div key={idx} className="flex  flex-col  h-auto w-auto gap-2 rounded-2xl p-5 text-black bg-white">
              <h3 className=' font-bold leading-tight'>{elem.Title}</h3>
              <p className='font-semibold mt-3 text-gray-750 leading-tight'>{elem.Detail}</p>
              <button onClick={() => {
                deletenote(idx)
              }} className='rounded-2xl px-1.5 active:scale-50 py-0.5 text-gray-200 font-light  bg-red-800'>DELETE</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App