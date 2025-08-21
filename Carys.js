import { useState } from 'react'

export default function Carys() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { sender: 'carys', text: 'Hi, I\'m Carys 👋 How can I help you today?' }
  ])
  const [input, setInput] = useState('')

  const sendMessage = () => {
    if (!input) return
    setMessages([...messages, { sender: 'user', text: input }, { sender: 'carys', text: 'Thanks! I\'ll process that soon.' }])
    setInput('')
  }

  return (
    <div>
      {!open && (
        <button onClick={() => setOpen(true)} className="fixed bottom-6 right-6 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg">
          Chat with Carys
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-white shadow-xl rounded-lg flex flex-col">
          <div className="flex justify-between items-center bg-blue-600 text-white px-3 py-2 rounded-t-lg">
            <span>Carys - AI Assistant</span>
            <button onClick={() => setOpen(false)}>✖</button>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={m.sender === 'user' ? 'text-right' : 'text-left'}>
                <span className={m.sender === 'user' ? 'bg-blue-100 px-2 py-1 rounded' : 'bg-gray-100 px-2 py-1 rounded'}>
                  {m.text}
                </span>
              </div>
            ))}
          </div>
          <div className="flex p-2 border-t">
            <input value={input} onChange={e => setInput(e.target.value)} placeholder="Type a message..." className="flex-1 border px-2 py-1 rounded"/>
            <button onClick={sendMessage} className="ml-2 bg-blue-600 text-white px-3 py-1 rounded">Send</button>
          </div>
        </div>
      )}
    </div>
  )
}