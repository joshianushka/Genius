//import React from 'react'
import {MessageSquare} from "lucide-react"
import { useSelector } from "react-redux"

function Nav() {

  const {selectedConversation}=useSelector(state=>state.conversation)
  const {messages}=useSelector(state=>state.message)
  

  return (
    <>
    {selectedConversation && <div className="h-14 flex items-center gap-2.5 border-b  border-white/[0.06 bg-[#0d0f14]">
        <div className=""><MessageSquare/></div>
        <div className="">{selectedConversation?.title || "New Chat"}</div>
        <div className="">{messages?.length}Messages</div>
    </div>}
    </>
  )
}

export default Nav