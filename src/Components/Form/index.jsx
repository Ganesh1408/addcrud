    import React, { useEffect, useState } from 'react'
    import DeleteForeverIcon from '@mui/icons-material/DeleteForever'
    


    const Form =()=>{

        const [inputMessage,setInputMessage] = useState('')
        const [messages,setMessages] = useState([])


            useEffect(()=>{
                onLoadMessage()
            },[])
            
        const onLoadMessage=async()=>{
            const apiUrl = 'http://localhost:3000/messages'
            const response = await fetch(apiUrl)
            const data = await response.json()
            setMessages(data)
            setInputMessage('')


        }

        console.log(messages)

        const submit=async(e)=>{
            e.preventDefault()
            console.log('message submitted')
            // setMessages((prev)=>[...prev,inputMessage])
            const apiUrl = 'http://localhost:3000/messages'
            setInputMessage()
            await fetch(apiUrl,{
                method:'POST',
                headers:{
                    'content-type':"application/json",
                },
                body:JSON.stringify({inputMessage})

            })
            setInputMessage('')
            await onLoadMessage()
            
        }

        const handleDelete=async(id)=>{
            const apiUrl = `http://localhost:3000/messages/${id}`
            await fetch(apiUrl ,{
                method:'DELETE'
            } )
            await onLoadMessage()
        }
        console.log([...messages].reverse)

        return (
            <form onSubmit={submit} className='m-auto text-center mt-3 w-[400px] border rounded-[4px] '>
                <input className='text-md text border-solid border rounded-[4px] m-2 pl-2 h-[30px] text-black font-semibold'   type="text" value={inputMessage} onChange={(e)=>setInputMessage(e.target.value)} placeholder="Enter the message" required />
                <button className="text-white bg-blue-700 w-[80px] h-[30px] rounded-[4px]" type="submit">Send</button>
                <ul className=' mt-3 '>
                    {[...messages].reverse().map((each,index)=>(
                        <div key = {index} className="flex flex-row place-content-between ml-3 mr-3 mb-2">
                        <li className="text-left" >{each.text}</li>
                        <button onClick={()=>handleDelete(each.ID)} ><DeleteForeverIcon/></button>
                        </div>
                    ))}
                </ul>
            </form>
        )


    }

    export default Form;