import { React, useRef, useEffect, useState } from 'react'
import visibility from '../assets/visibility.svg'
import invisibility from '../assets/invisibility.svg'
import copy from '../assets/copy.svg'


const Manager = () => {
  const [form, setform] = useState({ site: "", username: "", password: "" })
  const [PassArray, setPassArray] = useState([]);

  const ref = useRef();
  const passref = useRef();
  const copytoclip = (text) =>{
    alert("Copied to clipboard:"+text)
    navigator.clipboard.writeText(text)
  }
  const showPass = () => {


    if (ref.current.src === visibility) {
      ref.current.src = invisibility;
      passref.current.type = 'password'
    }
    else {
      ref.current.src = visibility
      passref.current.type = 'text'
    }
  }
  useEffect(() => {
    let passwords = localStorage.getItem("passwords")
    if (passwords) {
      setPassArray(JSON.parse(passwords))
    }


  }, [])

  const savePass = () => {
    setPassArray([...PassArray, form])
    localStorage.setItem("passwords", JSON.stringify([...PassArray, form]))
    console.log([...PassArray, form])
  }
  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value })
  }


  return (
    <div className='text-white'>
      <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_40%,#63e_100%)]"></div>

      <div className='text-center text-2xl text-purple-600 mt-10'>Smart Security for Every Account</div>
      <div className='mt-8 flex justify-center text-black'>
        <input type="text" className='bg-violet-200 w-200 rounded-2xl px-2' placeholder='Enter Website Name' value={form.site} name='site' onChange={handlechange} />

      </div>
      <div className='flex justify-center mt-6 gap-20'>
        <input type="text" className='bg-violet-200 w-90 rounded-2xl px-2  text-black' placeholder='Enter Username' value={form.username} name='username' onChange={handlechange} />
        <div className='relative'  >
          <input ref={passref} type='password' className='bg-violet-200 w-90 rounded-2xl px-2  text-black' placeholder='Enter Password' value={form.password} name='password' onChange={handlechange} />
          <span className='absolute right-2 text-black hover:cursor-pointer'  >
            <img src={invisibility} ref={ref} onClick={showPass} />
          </span>
        </div>
      </div>
      <div className='flex justify-center mt-6'>
        <button onClick={savePass} className='bg-purple-900 w-45 py-2.5 rounded-3xl hover:cursor-pointer'>Add Password</button>
      </div>
      <div className='text-white flex justify-center relative right-75 text-2xl mt-8 w-full '>
        <h1 className='text-purple-700'>Your Passwords</h1>
      </div>
      {PassArray.length === 0 && <div className='text-red-500 flex justify-center'>No Passwords found</div>}
      {PassArray.length != 0 &&
        <div className='flex justify-center mt-8 '>
          <table className="table-auto w-[90%] border border-purple-400 ">
            <thead >
              <tr className='bg-purple-400 '>
                <th className='text-left border-r border-purple-100 px-2'>Website</th>
                <th className='text-left border-r border-purple-100 px-2'>Username</th>
                <th className='text-left border-r border-purple-100 px-2'>Password</th>
              </tr>
            </thead>
            <tbody>
              {PassArray.map((item, index) => {
                return (

                  <tr key={index}>
                    <td className='border-r border-b border-purple-100 px-2 ' onClick={()=>{copytoclip(item.site)}}><div className='flex justify-between'><a href={item.site} target='_blank'>{item.site}</a><img src={copy} className='invert hover:cursor-pointer' /></div></td>
                    <td className='border-r border-b border-purple-100 px-2 ' onClick={()=>{copytoclip(item.username)}}><div className='flex justify-between'>{item.username}<img src={copy} className='invert hover:cursor-pointer' /></div></td>
                    <td className='border-r border-b border-purple-100 px-2 ' onClick={()=>{copytoclip(item.password)}}><div className='py-2 flex justify-between '>{item.password}<img src={copy} className='invert hover:cursor-pointer' /></div></td>
                  </tr>
                )
              })}


            </tbody>
          </table>
        </div>
      }
    </div>

  )
}

export default Manager
