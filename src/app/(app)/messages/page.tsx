'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Phone, Video, MoreVertical, Send, Paperclip, Smile, ArrowLeft, CheckCheck } from 'lucide-react'
import { PageTransition } from '@/components/shared/PageTransition'
import { UserAvatar } from '@/components/shared/UserAvatar'
import { VerifiedBadge } from '@/components/shared/VerifiedBadge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { MOCK_CONVERSATIONS } from '@/data/messages'
import { CURRENT_USER } from '@/data/users'
import { useIsMobile } from '@/hooks/useMediaQuery'
import { formatRelativeDate } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { Conversation, Message } from '@/types/message'

export default function MessagesPage() {
  const [conversations, setConversations] = useState(MOCK_CONVERSATIONS)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const isMobile = useIsMobile()

  const activeConv = conversations.find((c) => c.id === activeId)
  const otherUser = activeConv?.participants.find((p) => p.id !== CURRENT_USER.id)

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  useEffect(() => { scrollToBottom() }, [activeId, activeConv?.messages?.length])

  const sendMessage = () => {
    if (!newMessage.trim() || !activeId) return
    const msg: Message = {
      id: Date.now().toString(),
      senderId: CURRENT_USER.id,
      content: newMessage,
      type: 'text',
      createdAt: new Date().toISOString(),
      isRead: false,
    }
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, messages: [...(c.messages ?? []), msg], lastMessage: msg }
          : c
      )
    )
    setNewMessage('')
  }

  const showList = !isMobile || !activeId
  const showConv = !isMobile || !!activeId

  return (
    <PageTransition>
      <div className="flex h-[calc(100vh-64px)] overflow-hidden">
        {/* Chat list */}
        {showList && (
          <div className={cn('flex flex-col border-r border-border bg-white', isMobile ? 'w-full' : 'w-80 xl:w-96')}>
            {/* Header */}
            <div className="flex h-16 items-center justify-between border-b border-border px-4">
              <h2 className="font-syne text-lg font-bold">Messages</h2>
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose text-[10px] font-bold text-white">
                {conversations.filter((c) => c.unreadCount > 0).length}
              </span>
            </div>

            {/* Search */}
            <div className="p-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="h-9 w-full rounded-xl border border-border bg-muted/50 pl-9 pr-4 text-sm focus:border-rose/40 focus:outline-none"
                />
              </div>
            </div>

            {/* Conversation list */}
            <ScrollArea className="flex-1">
              {conversations.map((conv) => {
                const other = conv.participants.find((p) => p.id !== CURRENT_USER.id)!
                const isActive = conv.id === activeId

                return (
                  <button
                    key={conv.id}
                    onClick={() => setActiveId(conv.id)}
                    className={cn(
                      'flex w-full items-center gap-3 px-4 py-3 text-left transition hover:bg-muted/50',
                      isActive && 'bg-rose/5'
                    )}
                  >
                    <UserAvatar user={other} size="md" showOnline />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          <p className="text-sm font-semibold">{other.displayName}</p>
                          {other.isVerified && <VerifiedBadge />}
                        </div>
                        <span className="text-[10px] text-muted-foreground">
                          {formatRelativeDate(conv.updatedAt)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-0.5">
                        <p className="truncate text-xs text-muted-foreground max-w-[160px]">
                          {conv.lastMessage.senderId === CURRENT_USER.id && (
                            <CheckCheck className="mr-1 inline h-3 w-3 text-rose" />
                          )}
                          {conv.lastMessage.content}
                        </p>
                        {conv.unreadCount > 0 && (
                          <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-rose text-[10px] font-bold text-white">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                )
              })}
            </ScrollArea>
          </div>
        )}

        {/* Conversation window */}
        {showConv && (
          <div className="flex flex-1 flex-col bg-cream">
            {!activeId ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-rose/10">
                  <Send className="h-10 w-10 text-rose/50" />
                </div>
                <p className="font-syne font-bold text-foreground">Select a conversation</p>
                <p className="text-sm text-muted-foreground">Choose a chat from the left to start messaging</p>
              </div>
            ) : otherUser && activeConv ? (
              <>
                {/* Header */}
                <div className="flex h-16 items-center gap-3 border-b border-border bg-white px-4">
                  {isMobile && (
                    <button onClick={() => setActiveId(null)} className="mr-1 text-muted-foreground">
                      <ArrowLeft className="h-5 w-5" />
                    </button>
                  )}
                  <UserAvatar user={otherUser} size="md" showOnline />
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <p className="font-semibold">{otherUser.displayName}</p>
                      {otherUser.isVerified && <VerifiedBadge />}
                    </div>
                    <p className="text-xs text-emerald-500 font-medium">
                      {otherUser.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted">
                      <Phone className="h-4 w-4" />
                    </button>
                    <button className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted">
                      <Video className="h-4 w-4" />
                    </button>
                    <button className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-3">
                    {activeConv.messages?.map((msg) => {
                      const isOwn = msg.senderId === CURRENT_USER.id
                      return (
                        <div key={msg.id} className={cn('flex gap-2', isOwn && 'flex-row-reverse')}>
                          {!isOwn && <UserAvatar user={otherUser} size="xs" />}
                          <div className={cn(
                            'max-w-[70%] rounded-2xl px-4 py-2.5',
                            isOwn
                              ? 'bg-gradient-brand text-white rounded-br-sm'
                              : 'bg-white text-foreground rounded-bl-sm shadow-sm'
                          )}>
                            <p className="text-sm leading-relaxed">{msg.content}</p>
                            <p className={cn('mt-1 text-[10px]', isOwn ? 'text-white/60' : 'text-muted-foreground')}>
                              {new Date(msg.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                              {isOwn && <CheckCheck className="ml-1 inline h-3 w-3" />}
                            </p>
                          </div>
                        </div>
                      )
                    })}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>

                {/* Input */}
                <div className="flex items-end gap-2 border-t border-border bg-white p-4">
                  <button className="flex-shrink-0 text-muted-foreground hover:text-rose transition p-1">
                    <Paperclip className="h-5 w-5" />
                  </button>
                  <button className="flex-shrink-0 text-muted-foreground hover:text-rose transition p-1">
                    <Smile className="h-5 w-5" />
                  </button>
                  <div className="relative flex-1">
                    <textarea
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() }
                      }}
                      rows={1}
                      className="w-full resize-none rounded-2xl border border-border bg-muted/50 px-4 py-2.5 text-sm focus:border-rose/40 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose/20 max-h-32"
                    />
                  </div>
                  <button
                    onClick={sendMessage}
                    disabled={!newMessage.trim()}
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-brand text-white shadow-rose-sm transition hover:shadow-rose-md disabled:opacity-40"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </>
            ) : null}
          </div>
        )}
      </div>
    </PageTransition>
  )
}
