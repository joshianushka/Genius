//import React from 'react'
import { useDispatch, useSelector } from "react-redux"
import ChatInput from "./ChatInput"
import MessageList from "./MessageList"
import Nav from "./Nav"
import { useEffect } from "react"
import getMessages from "../features/getMessages.js"
import {setMessages} from '../redux/messageSlice.js'
function ChatArea() {
  const {selectedConversation}=useSelector(state=>state.conversation)
  const dispatch=useDispatch()
  useEffect(()=>{
    const getMsg=async()=>{
      if(selectedConversation){
        const data=await getMessages(selectedConversation?._id)
        dispatch(setMessages(data))
      }
    }
    getMsg()
  },[selectedConversation])

  return (
    <div className="flex-1 flex flex-col">
      <Nav/>
      <MessageList/>
      <ChatInput/>
    </div>
  )
}

export default ChatArea