'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, MessageSquare, Share2, MoreHorizontal, Send } from 'lucide-react';
import { apiGetPosts } from '@/services/content.services';
import { cn } from '@/lib/utils';

export default function SocialFeed() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [commentingId, setCommentingId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    apiGetPosts()
      .then(res => setPosts(res.posts || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-32 flex items-center justify-center text-[10px] font-black uppercase tracking-widest text-muted-foreground">Syncing Social Signals...</div>;

  return (
    <div className="space-y-6">
      {posts.map((post, idx) => (
        <motion.div
          key={post._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="rounded-3xl border border-border/40 bg-card/40 backdrop-blur-md overflow-hidden group hover:border-primary/20 transition-all"
        >
          {/* Post Header */}
          <div className="p-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-black">
                {post.companyId?.firstName?.[0] || 'U'}
              </div>
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  {post.companyId?.firstName} {post.companyId?.lastName}
                </h4>
                <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">
                  {post.mediaLabel || 'Update'} • {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
            <button className="p-2 hover:bg-muted/20 rounded-full transition-colors text-muted-foreground">
              <MoreHorizontal size={18} />
            </button>
          </div>

          {/* Post Content */}
          <div className="px-5 pb-5">
            <p className="text-sm text-foreground leading-relaxed">
              {post.text}
            </p>
          </div>

          {/* Post Actions */}
          <div className="px-5 py-4 border-t border-border/10 flex items-center gap-6">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-red-400 transition-colors">
              <Heart size={18} className={post.likes?.length > 0 ? "fill-red-400 text-red-400" : ""} />
              <span className="text-xs font-bold">{post.likes?.length || 0}</span>
            </button>
            <button 
              onClick={() => setCommentingId(commentingId === post._id ? null : post._id)}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <MessageSquare size={18} />
              <span className="text-xs font-bold">{post.comments?.length || 0}</span>
            </button>
            <button className="flex items-center gap-2 text-muted-foreground hover:text-blue-400 transition-colors">
              <Share2 size={18} />
            </button>
          </div>

          {/* Comments Section */}
          <AnimatePresence>
            {commentingId === post._id && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-muted/10 border-t border-border/10 overflow-hidden"
              >
                <div className="p-5 space-y-4">
                  {post.comments?.map((comment: any, cIdx: number) => (
                    <div key={cIdx} className="flex gap-3">
                      <div className="h-7 w-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black shrink-0">
                        S
                      </div>
                      <div className="flex-1 p-3 rounded-2xl bg-card border border-border/40">
                        <p className="text-xs text-foreground font-medium">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Add a comment..."
                      className="flex-1 h-10 px-4 rounded-xl bg-card border border-border/40 text-xs outline-none focus:border-primary/40"
                    />
                    <button className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary text-white shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                      <Send size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}
