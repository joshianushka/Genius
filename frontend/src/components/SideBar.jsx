//import React from 'react'
import { PanelLeftIcon, PanelRight,PenBoxIcon ,Plus,MessageSquare,User,Coins,LogOut} from "lucide-react"
import { useEffect, useState } from "react"
import {useDispatch, useSelector} from "react-redux"
import { getConversations } from "../features/getConversations.js"
import { createConversation } from "../features/createConversation.js"
import { addConversation, setConversations, setSelectedConversation } from "../redux/conversationSlice.js"
import { setUserdata } from "../redux/userSlice.js"
import logOut from "../features/logOut.js"


function SideBar() {
  const[collapsed,setCollapsed]=useState(false)
  const[imageError,setImageError]=useState(false)
  const dispatch=useDispatch()
  const {conversations,selectedConversation}=useSelector(state=>state.conversation)
  const {userData}=useSelector(state=>state.user)
  useEffect(()=>{
    const getConv=async()=>{
      const data=await getConversations()
      dispatch(setConversations(data))
    }
    getConv()
  },[dispatch, userData?._id])

  const handleCreateConversation=async()=>{
    const data=await createConversation()
    dispatch(addConversation(data))
  }

  if(collapsed){
    return(
      <div className="">
        <button className="" onClick={()=>setCollapsed(false)}><PanelRight/></button>
        <button><Plus/></button>

         <div>
          {
            conversations.map((conv,i)=>{
              const isActive=selectedConversation?._id==conv?._id
              return(<div key={conv._id} onClick={()=>dispatch(setSelectedConversation(conv))}
              className=""
              >
                <div className="">
                <MessageSquare size={13}/>
                </div>
                
              </div>
              )
            })
          }
        </div>

          <div className="">{
              (userData?.avatar && !imageError)?
              <img className=""
              src={userData?.avatar} alt={"image"}
              onError={()=>setImageError(true)}
              />:
              <div className=""><User/></div>}
          </div>

      </div>
    )
  }

  return (
    <div className='fixed lg:static inset-y-0 left-0 z-50 w-[270px] h-screen shrink-0
    bg-[#0d0f14] border-r border-white/[0.06]'>
      <div className="flex flex-col h-full">
        <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06]">
          <div className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500
          hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent
          border-none cursor-pointer"
          onClick={()=>setCollapsed(true)}>

            <PanelLeftIcon/>
          </div>
          <span className="rext-[16px] font-semibold text-slate-100 tracking-tight flex-1">GeniusAI</span>
          <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10
          border border-indigo-500/20 px-2 py-0.5 rounded-full tracking-wide">free</span>
          <button className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500
          hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent
          border-none cursor-pointer" onClick={handleCreateConversation}><PenBoxIcon size={14}/></button>
        </div>

        <div className="px-4 pt-4 pb-1">
          <button className="w-full flex items-center justify-center gap-2 text-sm font-medium text-white
          bg-linear-to-br from-indigo-500 to-violet-700 rounded-xl py-[10px] border-none cursor-pointer
          hover:opacity-90 transition-opacity duration-150" onClick={handleCreateConversation}>
            <Plus size={15}/>
            New Chat
          </button>
        </div>

        {conversations.lenght==0 ?
          <div>NO RECENT CONVERSATIONS</div>:
          <div>RECENTS</div>
        }

        <div>
          {
            conversations.map((conv,i)=>{
              const isActive=selectedConversation?._id==conv?._id
              return(<div key={conv._id} onClick={()=>dispatch(setSelectedConversation(conv))}
              className=""
              >
                <div className="">
                <MessageSquare size={13}/>
                </div>
                <span className="">{conv?.title || "New Chat"}</span>
              </div>
              )
            })
          }
        </div>

        <div className="mx-2.5 h-px bg-white/[0.06]"/>

        <div>
          {userData?
          (<div className="">
            <div className="">{
              (userData?.avatar && !imageError)?
              <img className=""
              src={userData?.avatar} alt={"image"}
              onError={()=>setImageError(true)}
              />:
              <div className=""><User/></div>}
            </div>
            <div className="">
              <p className="">{userData?.name || "user"}</p>
              <p className="">{"Free Plan"}</p>
            </div>
            <div className="">
              <button><Coins/></button>
              <button onClick={()=>{
                logOut();
                dispatch(setUserdata(null))
              }}><LogOut/></button>
            </div>
          </div>)
          :<button></button>}
        </div>
        
      </div>
    </div>
  )
}

export default SideBar