'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, User, MessageSquare, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { apiCreateConversation } from '@/services/messaging.services';

// We'll use a simple user fetch since we don't have a dedicated "Search All Users" service yet
// In a real app, you'd call an API. For now, we'll try to fetch candidates/mentors.

interface UserPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreated: (conv: any) => void;
  currentUserId: string;
}

export default function UserPickerModal({ isOpen, onClose, onCreated, currentUserId }: UserPickerModalProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    // For testing purposes, we'll fetch some users
    // In production, this would be a real search endpoint
    setLoading(true);
    fetch('http://localhost:5001/api/users', {
        headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } // Fallback for testing
    })
    .then(res => res.json())
    .then(data => {
        // Filter out current user
        const filtered = (Array.isArray(data) ? data : data.users || []).filter((u: any) => u._id !== currentUserId);
        setUsers(filtered);
    })
    .catch(console.error)
    .finally(() => setLoading(false));
  }, [isOpen, currentUserId]);

  const handleStartChat = async () => {
    if (!selectedUserId) return;
    try {
      const conv = await apiCreateConversation({
        type: 'direct',
        participantIds: [selectedUserId]
      });
      onCreated(conv);
      onClose();
    } catch (err) {
      alert('Failed to start conversation');
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          onClick={e => e.stopPropagation()}
          className="w-full max-w-md bg-card rounded-3xl border border-border/40 overflow-hidden shadow-2xl"
        >
          <div className="p-6 border-b border-border/30 flex items-center justify-between">
            <h2 className="text-lg font-black text-foreground">New Message</h2>
            <button onClick={onClose} className="p-2 hover:bg-muted/40 rounded-xl transition-colors">
              <X size={20} className="text-muted-foreground" />
            </button>
          </div>

          <div className="p-4">
            <div className="relative mb-4">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/40" />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-muted/20 border border-border/30 text-sm font-medium outline-none focus:border-primary/40 transition-colors"
              />
            </div>

            <div className="h-[300px] overflow-y-auto custom-scrollbar space-y-1">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full gap-2">
                   <div className="w-8 h-8 border-2 border-primary/20 border-t-primary rounded-full animate-spin" />
                   <p className="text-[10px] font-bold text-muted-foreground uppercase">Searching...</p>
                </div>
              ) : users.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                    <User size={32} className="text-muted-foreground/20 mb-2" />
                    <p className="text-sm font-bold text-muted-foreground/40">No users found</p>
                </div>
              ) : (
                users.filter(u => `${u.firstName} ${u.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())).map(user => (
                  <button
                    key={user._id}
                    onClick={() => setSelectedUserId(user._id)}
                    className={cn(
                      "w-full flex items-center gap-3 p-3 rounded-xl transition-all text-left",
                      selectedUserId === user._id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/20 border border-transparent"
                    )}
                  >
                    <div className="w-10 h-10 rounded-xl bg-muted/40 flex items-center justify-center font-bold text-sm">
                      {user.firstName?.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-foreground">{user.firstName} {user.lastName}</p>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{user.role}</p>
                    </div>
                    {selectedUserId === user._id && <Check size={18} className="text-primary" />}
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="p-6 bg-muted/5 border-t border-border/30">
            <button
              onClick={handleStartChat}
              disabled={!selectedUserId}
              className="w-full h-12 rounded-2xl bg-primary text-white font-black text-sm shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <MessageSquare size={18} /> Start Conversation
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
