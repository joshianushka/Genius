//import React from 'react'
import ChatInput from "./ChatInput"
import MessageList from "./MessageList"
import Nav from "./Nav"

function ChatArea() {
  return (
    <div flex-1 flex flex-col>
      <Nav/>
      <MessageList/>
      <ChatInput/>
    </div>
  )
}

export default ChatArea