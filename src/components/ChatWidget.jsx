import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { MessageCircle, Send, X } from 'lucide-react'
import menuData from '../data/menuData.js'
import { cafeInfo, createWhatsAppUrl } from '../data/cafeInfo.js'

const initialMessage = {
  id: 0,
  role: 'assistant',
  text: 'Hi! Ask about menu prices, ordering, or directions.',
}

function getReply(question) {
  const normalizedQuestion = question.toLowerCase()
  const matchedItem = menuData.find((item) =>
    normalizedQuestion.includes(item.name.toLowerCase()),
  )

  if (
    matchedItem &&
    /available|availability|stock|today/.test(normalizedQuestion)
  ) {
    return `Please contact the cafe to confirm whether ${matchedItem.name} is available today.`
  }

  if (matchedItem && /order|buy|whatsapp/.test(normalizedQuestion)) {
    return `${matchedItem.name} is listed for Rs. ${matchedItem.price}. Use the WhatsApp link below to ask about availability and place your order.`
  }

  if (matchedItem) {
    return `${matchedItem.name}: Rs. ${matchedItem.price}. ${matchedItem.description}`
  }

  if (/vegetarian|vegan/.test(normalizedQuestion)) {
    const vegMomo = menuData.find((item) => item.name === 'Veg Momo')
    return `${vegMomo.name} is listed on our menu for Rs. ${vegMomo.price}. Please contact the cafe directly to confirm ingredients or other dietary needs.`
  }

  if (/allerg|ingredient|dietary/.test(normalizedQuestion)) {
    return 'Please contact the cafe directly about ingredients or dietary needs so the team can confirm the details for you.'
  }

  if (/delivery|deliver|reservation|reserve|table|payment|pay|card|cash/.test(normalizedQuestion)) {
    return 'I don’t have confirmed details for that. Please call or WhatsApp the cafe so the team can help you.'
  }

  if (/hour|open|closing|timing/.test(normalizedQuestion)) {
    return `The cafe is open from ${cafeInfo.openingHours}.`
  }

  if (/where|address|direction|location|map/.test(normalizedQuestion)) {
    return `You can find us at ${cafeInfo.address}. Use the directions link below to open Google Maps.`
  }

  if (/order|takeaway|whatsapp/.test(normalizedQuestion)) {
    return 'Browse the menu, then choose Order on WhatsApp to send your request directly to the cafe.'
  }

  if (/menu|price|cost|momo|chowmein|fries/.test(normalizedQuestion)) {
    const items = menuData
      .map((item) => `${item.name} — Rs. ${item.price}`)
      .join('; ')
    return `Here are the current menu items and prices: ${items}.`
  }

  if (/review|rating/.test(normalizedQuestion)) {
    return 'Open Google Maps using the link below, then choose Reviews to read or leave a review.'
  }

  if (/phone|call|contact/.test(normalizedQuestion)) {
    return `Call us at ${cafeInfo.phoneDisplay}, or use the WhatsApp link below to message the cafe.`
  }

  if (/^(hi|hello|hey)\b/.test(normalizedQuestion)) {
    return 'Hello! Ask me about the menu, ordering, or directions.'
  }

  return 'I’m not sure. Call or WhatsApp the cafe and the team can help.'
}

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([initialMessage])
  const messageId = useRef(1)
  const inputRef = useRef(null)
  const toggleRef = useRef(null)
  const messagesEndRef = useRef(null)
  const whatsappUrl = createWhatsAppUrl(
    'Hello Love Point Cafe! I have a question.',
  )

  useEffect(() => {
    if (!isOpen) return undefined

    inputRef.current?.focus()

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ block: 'end' })
    }
  }, [isOpen, messages])

  function sendQuestion(text = question) {
    const trimmedQuestion = text.trim()
    if (!trimmedQuestion) return

    setMessages((currentMessages) => [
      ...currentMessages,
      {
        id: messageId.current++,
        role: 'user',
        text: trimmedQuestion,
      },
      {
        id: messageId.current++,
        role: 'assistant',
        text: getReply(trimmedQuestion),
      },
    ])
    setQuestion('')
  }

  return (
    <>
      {isOpen && (
        <section
          id="cafe-helper-panel"
          aria-labelledby="cafe-helper-title"
          className="fixed bottom-20 left-3 right-3 z-50 flex h-[30rem] max-h-[calc(100dvh-6rem)] max-w-sm flex-col overflow-hidden rounded-xl border border-[#6B1F32]/20 bg-[#F7F0E7] shadow-2xl sm:left-auto sm:right-4 sm:w-[calc(100vw-2rem)]"
          role="dialog"
        >
          <header className="flex items-center justify-between bg-[#6B1F32] px-4 py-3 text-white">
            <div>
              <h2 id="cafe-helper-title" className="font-semibold">
                Love Point Cafe Helper
              </h2>
              <p className="text-xs text-white/80">
                Automated replies
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false)
                toggleRef.current?.focus()
              }}
              aria-label="Close cafe helper"
              className="rounded-full p-2 transition-colors hover:bg-white/15 focus-visible:outline-white"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </header>

          <div
            aria-label="Chat messages"
            aria-live="polite"
            className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4"
            role="log"
          >
            {messages.map((message) => (
              <p
                key={message.id}
                className={`max-w-[90%] whitespace-pre-wrap rounded-xl px-3 py-2 text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'ml-auto bg-[#6B1F32] text-white'
                    : 'bg-white text-[#38251F] shadow-sm'
                }`}
              >
                {message.text}
              </p>
            ))}

            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Show me the menu and prices',
                  'How do I order?',
                  'Where are you?',
                ].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendQuestion(prompt)}
                    className="rounded-full border border-[#6B1F32]/30 px-3 py-1.5 text-xs text-[#6B1F32] transition-colors hover:bg-[#6B1F32]/10 focus-visible:outline-[#6B1F32]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <nav
            aria-label="Cafe helper links"
            className="flex justify-around border-t border-[#6B1F32]/15 bg-white px-2 py-2 text-xs text-[#6B1F32]"
          >
            <Link to="/menu" className="px-2 py-1 underline underline-offset-2">
              Menu
            </Link>
            <a
              href={cafeInfo.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 underline underline-offset-2"
            >
              Directions
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 underline underline-offset-2"
            >
              WhatsApp
            </a>
          </nav>

          <form
            className="flex gap-2 border-t border-[#6B1F32]/15 bg-white p-3"
            onSubmit={(event) => {
              event.preventDefault()
              sendQuestion()
            }}
          >
            <label className="sr-only" htmlFor="cafe-helper-question">
              Ask the cafe helper
            </label>
            <input
              ref={inputRef}
              id="cafe-helper-question"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={280}
              placeholder="Type a question..."
              className="min-w-0 flex-1 rounded-lg border border-[#38251F]/20 px-3 py-2 text-base text-[#38251F] outline-none focus:border-[#6B1F32] sm:text-sm"
            />
            <button
              type="submit"
              disabled={!question.trim()}
              aria-label="Send question"
              className="rounded-lg bg-[#6B1F32] px-3 text-white transition-colors hover:bg-[#38251F] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={18} aria-hidden="true" />
            </button>
          </form>
        </section>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? 'Close cafe helper' : 'Open cafe helper'}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-controls={isOpen ? 'cafe-helper-panel' : undefined}
        className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#6B1F32] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-[#38251F]"
      >
        {isOpen ? (
          <X size={24} aria-hidden="true" />
        ) : (
          <MessageCircle size={24} aria-hidden="true" />
        )}
      </button>
    </>
  )
}

export default ChatWidget
