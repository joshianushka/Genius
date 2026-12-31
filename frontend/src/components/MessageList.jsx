import { useSelector } from "react-redux"
import MessageBubble from "./MessageBubble"


function MessageList() {
  const { selectedConversation } = useSelector(state => state.conversation)
  const {messages}=useSelector(state=>state.message)
 

  return (
   <div className="flex-1">
    {messages.length==0 || !selectedConversation ?(
      <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
        <div className="flex flex-col gap-1.5">
          <h1 className="">GeniusAI</h1>
          <p className="">How Can I Help You?</p>
          <p className="">Ask me anything</p>
        </div>
        <div></div>
      </div>
    ):(
      <div className="">{messages.map((msg,i)=>(
        <div>
          <MessageBubble key={msg?._id} role={msg?.role} content={msg?.content}/>
        </div>
      ))}</div>
    )}
   </div>
  )
}

export default MessageList