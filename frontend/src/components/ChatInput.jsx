import { Mic, Paperclip, Send } from 'lucide-react'
import React, { useState } from 'react'

function ChatInput() {
  const [value,setValue]=useState("")
  return (
    <div className=''>
      <div className='flex flex-col gap-2'>
        <textarea placeholder="Ask anything..." 
        onChange={(e)=>setValue(e.target.value)} value={value.trim()}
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
          <button><Send/></button>
        </div>
      </div>
    </div>
  )
}

export default ChatInput