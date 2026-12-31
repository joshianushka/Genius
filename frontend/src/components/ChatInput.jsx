import { Mic, Paperclip, Send } from 'lucide-react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import sendMessage from '../features/sendMessage'
import { setMessages } from '../redux/messageSlice'

function ChatInput() {
  const [value,setValue]=useState("")
  const {selectedConversation}=useSelector(state=>state.conversation)
  const {messages}=useSelector(state=>state.message)
  const dispatch=useDispatch()
  const handleSendMessage=async()=>{
    const payload={
      prompt:value.trim(),conversationId:selectedConversation?._id
    }
    dispatch(setMessages([...messages,{role:"user",content:value.trim()}]))
    const data=await sendMessage(payload)
    console.log(data)
  }
  return (
    <div className=''>
      <div className='flex flex-col gap-2'>
        <textarea placeholder="Ask anything..." 
        onChange={(e)=>setValue(e.target.value)} value={value}
        className='rows={3}'></textarea>
        <div className='flex items-center justify-between'>
          <div>
            <button>
              <Paperclip/>
            </button>
            <button>
              <Mic/>
            </button>
          </div>
          <button disabled={!value}
          onClick={handleSendMessage}><Send/></button>
        </div>
      </div>
    </div>
  )
}

export default ChatInput