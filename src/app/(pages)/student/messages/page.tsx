'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession } from 'next-auth/react';
import {
  Search, Send, Phone, Video, MoreVertical, Users, Plus,
  Hash, MessageCircle, ChevronLeft, Smile, Paperclip, Mic,
  Check, CheckCheck, Circle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getSocket } from '@/lib/socket';
import {
  apiGetConversations, apiGetMessages, apiSendMessage, apiMarkAsRead,
  type Conversation, type Message as MessageType
} from '@/services/messaging.services';
import UserPickerModal from '../_components/user-picker-modal';
import VideoCallOverlay from '../../_components/video-call-overlay';

export default function MessagesPage() {
  const { data: session } = useSession();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConv, setActiveConv] = useState<Conversation | null>(null);
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [typingUsers, setTypingUsers] = useState<Record<string, string>>({});
  const [onlineUsers, setOnlineUsers] = useState<Set<string>>(new Set());
  const [showUserPicker, setShowUserPicker] = useState(false);
  const [activeCall, setActiveCall] = useState<{
    isOpen: boolean;
    type: 'audio' | 'video';
    isIncoming: boolean;
    remoteUser: { id: string; name: string };
    conversationId: string;
  }>({
    isOpen: false,
    type: 'video',
    isIncoming: false,
    remoteUser: { id: '', name: '' },
    conversationId: '',
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentUserId = (session?.user as any)?.id;

  // Load conversations
  useEffect(() => {
    apiGetConversations()
      .then(setConversations)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Socket.IO events
  useEffect(() => {
    if (!currentUserId) return;
    const socket = getSocket();

    socket.on('new_message', (msg: MessageType) => {
      setMessages(prev => {
        if (prev.some(m => m._id === msg._id)) return prev;
        return [...prev, msg];
      });
      // Update conversation list
      setConversations(prev =>
        prev.map(c =>
          c._id === msg.conversationId
            ? { ...c, lastMessage: { content: msg.content, sender: msg.sender, timestamp: msg.createdAt }, unreadCount: c._id === activeConv?._id ? c.unreadCount : c.unreadCount + 1 }
            : c
        ).sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
      );
    });

    socket.on('user_typing', ({ conversationId, userId, userName }: any) => {
      if (userId !== currentUserId) {
        setTypingUsers(prev => ({ ...prev, [conversationId]: userName }));
      }
    });

    socket.on('user_stop_typing', ({ conversationId, userId }: any) => {
      setTypingUsers(prev => { const next = { ...prev }; delete next[conversationId]; return next; });
    });

    socket.on('user_online', ({ userId }: any) => setOnlineUsers(prev => new Set(prev).add(userId)));
    socket.on('user_offline', ({ userId }: any) => setOnlineUsers(prev => { const next = new Set(prev); next.delete(userId); return next; }));

    // ── Call signaling ──────────────────────────────────────────────────────
    socket.on('incoming_call', ({ conversationId, callType, caller }: any) => {
      setActiveCall({
        isOpen: true,
        type: callType,
        isIncoming: true,
        remoteUser: { id: caller.id, name: caller.name },
        conversationId,
      });
    });

    return () => {
      socket.off('new_message');
      socket.off('user_typing');
      socket.off('user_stop_typing');
      socket.off('user_online');
      socket.off('user_offline');
      socket.off('incoming_call');
    };
  }, [currentUserId, activeConv]);

  // Load messages when conversation changes
  useEffect(() => {
    if (!activeConv) return;
    apiGetMessages(activeConv._id).then(data => {
      setMessages(data.messages);
      setTimeout(() => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
    });
    apiMarkAsRead(activeConv._id);
    getSocket().emit('join_conversation', activeConv._id);
  }, [activeConv?._id]);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = async () => {
    if (!newMessage.trim() || !activeConv || sending) return;
    setSending(true);
    try {
      await apiSendMessage(activeConv._id, { content: newMessage.trim() });
      setNewMessage('');
      getSocket().emit('stop_typing', { conversationId: activeConv._id });
    } catch (err) {
      console.error(err);
    }
    setSending(false);
    inputRef.current?.focus();
  };

  const handleTyping = () => {
    if (!activeConv) return;
    const socket = getSocket();
    socket.emit('typing', { conversationId: activeConv._id });
    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit('stop_typing', { conversationId: activeConv._id });
    }, 2000);
  };

  const getOtherParticipant = (conv: Conversation) => {
    return conv.participants.find(p => p._id !== currentUserId) || conv.participants[0];
  };

  const getConversationName = (conv: Conversation) => {
    if (conv.type === 'group') return conv.name || 'Group Chat';
    const other = getOtherParticipant(conv);
    return `${other.firstName} ${other.lastName}`;
  };

  const getAvatar = (conv: Conversation) => {
    if (conv.type === 'group') return null;
    const other = getOtherParticipant(conv);
    return other.avatarUrl || other.profileImage;
  };

  const filteredConversations = conversations.filter(c =>
    getConversationName(c).toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: string) => {
    const d = new Date(date);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return 'Today';
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="flex h-[calc(100vh-80px)] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Loading Messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-80px)] max-w-[1600px] mx-auto overflow-hidden">
      {/* ─── Conversation List ─── */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className={cn(
          "w-[380px] border-r border-border/40 flex flex-col bg-card/20 backdrop-blur-xl shrink-0",
          activeConv && "hidden md:flex"
        )}
      >
        {/* Header */}
        <div className="p-5 border-b border-border/30">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-black text-foreground tracking-tight">Messages</h1>
            <button 
              onClick={() => setShowUserPicker(true)}
              className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center hover:bg-primary/20 transition-colors"
            >
              <Plus size={18} />
            </button>
          </div>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/40" />
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl bg-muted/30 border border-border/40 text-sm font-medium outline-none focus:border-primary/40 transition-colors placeholder:text-muted-foreground/30"
            />
          </div>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {filteredConversations.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-3 px-8">
              <div className="w-16 h-16 rounded-2xl bg-muted/20 flex items-center justify-center">
                <MessageCircle size={28} className="text-muted-foreground/30" />
              </div>
              <p className="text-sm font-bold text-muted-foreground/60 text-center">No conversations yet</p>
              <p className="text-xs text-muted-foreground/40 text-center">Start a conversation with your mentor or team</p>
            </div>
          ) : (
            filteredConversations.map(conv => {
              const isActive = activeConv?._id === conv._id;
              const avatar = getAvatar(conv);
              const other = getOtherParticipant(conv);
              const isOnline = conv.type === 'direct' && onlineUsers.has(other._id);

              return (
                <button
                  key={conv._id}
                  onClick={() => setActiveConv(conv)}
                  className={cn(
                    "w-full flex items-center gap-3 px-5 py-4 transition-all text-left border-b border-border/10 hover:bg-muted/20",
                    isActive && "bg-primary/5 border-l-2 border-l-primary"
                  )}
                >
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    {avatar ? (
                      <img src={`http://localhost:5001${avatar}`} alt="" className="w-12 h-12 rounded-2xl object-cover" />
                    ) : (
                      <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm",
                        conv.type === 'group' ? "bg-primary/10 text-primary" : "bg-muted/40 text-foreground"
                      )}>
                        {conv.type === 'group' ? <Users size={20} /> : getConversationName(conv).charAt(0)}
                      </div>
                    )}
                    {isOnline && (
                      <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-background" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-foreground truncate">{getConversationName(conv)}</h3>
                      {conv.lastMessage?.timestamp && (
                        <span className="text-[10px] font-bold text-muted-foreground/50 shrink-0">
                          {formatDate(conv.lastMessage.timestamp)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <p className="text-xs text-muted-foreground truncate">
                        {typingUsers[conv._id] ? (
                          <span className="text-primary italic">{typingUsers[conv._id]} is typing...</span>
                        ) : (
                          conv.lastMessage?.content || 'No messages yet'
                        )}
                      </p>
                      {conv.unreadCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-primary text-white text-[10px] font-black min-w-[20px] text-center shrink-0">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </motion.div>

      {/* ─── Chat Area ─── */}
      <div className="flex-1 flex flex-col min-w-0">
        {!activeConv ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4">
            <div className="w-24 h-24 rounded-3xl bg-muted/10 flex items-center justify-center border border-border/20">
              <MessageCircle size={40} className="text-muted-foreground/20" />
            </div>
            <h2 className="text-lg font-black text-muted-foreground/40">Select a conversation</h2>
            <p className="text-sm text-muted-foreground/30">Choose a conversation to start messaging</p>
          </div>
        ) : (
          <>
            {/* Chat Header */}
            <div className="h-[72px] px-6 border-b border-border/30 flex items-center justify-between bg-card/10 backdrop-blur-md shrink-0">
              <div className="flex items-center gap-3">
                <button onClick={() => setActiveConv(null)} className="md:hidden p-2 -ml-2 text-muted-foreground hover:text-foreground">
                  <ChevronLeft size={20} />
                </button>
                <div className="relative">
                  {getAvatar(activeConv) ? (
                    <img src={`http://localhost:5001${getAvatar(activeConv)}`} alt="" className="w-10 h-10 rounded-xl object-cover" />
                  ) : (
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm",
                      activeConv.type === 'group' ? "bg-primary/10 text-primary" : "bg-muted/40"
                    )}>
                      {activeConv.type === 'group' ? <Users size={18} /> : getConversationName(activeConv).charAt(0)}
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-sm font-black text-foreground">{getConversationName(activeConv)}</h2>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    {typingUsers[activeConv._id] ? (
                      <span className="text-primary">{typingUsers[activeConv._id]} is typing...</span>
                    ) : activeConv.type === 'group' ? (
                      `${activeConv.participants.length} members`
                    ) : (
                      onlineUsers.has(getOtherParticipant(activeConv)._id) ? '● Online' : '○ Offline'
                    )}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Audio call – only for direct conversations */}
                {activeConv.type === 'direct' && (
                  <button
                    title="Audio call"
                    onClick={() => {
                      const other = getOtherParticipant(activeConv);
                      setActiveCall({
                        isOpen: true,
                        type: 'audio',
                        isIncoming: false,
                        remoteUser: { id: other._id, name: `${other.firstName} ${other.lastName}` },
                        conversationId: activeConv._id,
                      });
                    }}
                    className="w-9 h-9 rounded-xl hover:bg-muted/30 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Phone size={18} />
                  </button>
                )}
                {/* Video call – only for direct conversations */}
                {activeConv.type === 'direct' && (
                  <button
                    title="Video call"
                    onClick={() => {
                      const other = getOtherParticipant(activeConv);
                      setActiveCall({
                        isOpen: true,
                        type: 'video',
                        isIncoming: false,
                        remoteUser: { id: other._id, name: `${other.firstName} ${other.lastName}` },
                        conversationId: activeConv._id,
                      });
                    }}
                    className="w-9 h-9 rounded-xl hover:bg-muted/30 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Video size={18} />
                  </button>
                )}
                <button className="w-9 h-9 rounded-xl hover:bg-muted/30 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
                  <MoreVertical size={18} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto custom-scrollbar px-6 py-4 space-y-1">
              {messages.map((msg, i) => {
                const isMine = msg.sender._id === currentUserId;
                const showAvatar = !isMine && (i === 0 || messages[i - 1]?.sender._id !== msg.sender._id);
                const showTime = i === messages.length - 1 || messages[i + 1]?.sender._id !== msg.sender._id;

                return (
                  <div key={msg._id} className={cn("flex gap-2", isMine ? "justify-end" : "justify-start")}>
                    {!isMine && (
                      <div className="w-8 shrink-0">
                        {showAvatar && (
                          <div className="w-8 h-8 rounded-lg bg-muted/30 flex items-center justify-center text-[10px] font-black text-muted-foreground">
                            {msg.sender.firstName?.charAt(0)}
                          </div>
                        )}
                      </div>
                    )}
                    <div className={cn("max-w-[70%]", isMine && "items-end")}>
                      {showAvatar && !isMine && activeConv.type === 'group' && (
                        <p className="text-[10px] font-bold text-muted-foreground/60 mb-0.5 ml-1">
                          {msg.sender.firstName} {msg.sender.lastName}
                        </p>
                      )}
                      <div className={cn(
                        "px-4 py-2.5 rounded-2xl text-sm leading-relaxed",
                        isMine
                          ? "bg-primary text-white rounded-br-md"
                          : "bg-muted/30 text-foreground rounded-bl-md border border-border/20"
                      )}>
                        {msg.content}
                      </div>
                      {showTime && (
                        <div className={cn("flex items-center gap-1 mt-1 px-1", isMine && "justify-end")}>
                          <span className="text-[10px] text-muted-foreground/40">{formatTime(msg.createdAt)}</span>
                          {isMine && (
                            msg.readBy.length > 1
                              ? <CheckCheck size={12} className="text-primary" />
                              : <Check size={12} className="text-muted-foreground/40" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-6 py-4 border-t border-border/30 bg-card/5">
              <div className="flex items-center gap-3">
                <button className="w-10 h-10 rounded-xl hover:bg-muted/30 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors shrink-0">
                  <Paperclip size={20} />
                </button>
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    type="text"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={e => { setNewMessage(e.target.value); handleTyping(); }}
                    onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    className="w-full h-12 px-5 rounded-2xl bg-muted/20 border border-border/30 text-sm font-medium outline-none focus:border-primary/40 transition-colors placeholder:text-muted-foreground/30"
                  />
                </div>
                <button
                  onClick={handleSend}
                  disabled={!newMessage.trim() || sending}
                  className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all",
                    newMessage.trim()
                      ? "bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-primary/40"
                      : "bg-muted/20 text-muted-foreground/30"
                  )}
                >
                  <Send size={20} className={newMessage.trim() ? "-rotate-45" : ""} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <UserPickerModal 
        isOpen={showUserPicker}
        onClose={() => setShowUserPicker(false)}
        currentUserId={currentUserId}
        onCreated={(conv) => {
          setConversations(prev => [conv, ...prev.filter(c => c._id !== conv._id)]);
          setActiveConv(conv);
        }}
      />

      {/* ─── Call Overlay ─── Rendered globally so it works even if no conversation is open */}
      {activeCall.isOpen && (
        <VideoCallOverlay
          isOpen={activeCall.isOpen}
          onClose={() =>
            setActiveCall(prev => ({ ...prev, isOpen: false, remoteUser: { id: '', name: '' }, conversationId: '' }))
          }
          callType={activeCall.type}
          conversationId={activeCall.conversationId}
          remoteUserId={activeCall.remoteUser.id}
          remoteUserName={activeCall.remoteUser.name}
          isIncoming={activeCall.isIncoming}
        />
      )}

    </div>
  );
}
