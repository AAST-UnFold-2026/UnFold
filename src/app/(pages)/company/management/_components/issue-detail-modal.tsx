"use client";

import { useEffect, useState } from "react";
import { 
  X, 
  MoreHorizontal, 
  Paperclip, 
  Plus, 
  MessageSquare, 
  History, 
  Link as LinkIcon,
  Flag,
  Share2,
  Trash2,
  ChevronDown,
  ArrowRight,
  Clock,
  Zap,
  Bookmark,
  CheckCircle2,
  Bug,
  ChevronsUp,
  ArrowUp,
  GripHorizontal,
  ArrowDown,
  ChevronsDown,
  Loader2
} from "@/lib/icons";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import AgileAvatar from "./agile-avatar";
import { toast } from "sonner";
import { useSession } from "next-auth/react";
import { useAgileStore } from "@/store/agile-store";
import { apiCheckAI } from "@/services/task.services";
import { Button } from "@/components/ui/button";

interface IssueDetailModalProps {
  issueId: string | null;
  onClose: () => void;
}

const ISSUE_TYPE_ICONS: Record<string, any> = {
  story: { icon: Bookmark, color: "text-emerald-500", bgColor: "bg-emerald-500", label: "Story" },
  task: { icon: CheckCircle2, color: "text-blue-500", bgColor: "bg-blue-500", label: "Task" },
  bug: { icon: Bug, color: "text-rose-500", bgColor: "bg-rose-500", label: "Bug" },
  epic: { icon: Zap, color: "text-purple-600", bgColor: "bg-purple-600", label: "Epic" },
};

const PRIORITY_META: Record<string, any> = {
  critical: { icon: ChevronsUp, color: "text-rose-600", label: "Highest" },
  high: { icon: ArrowUp, color: "text-rose-500", label: "High" },
  highest: { icon: ChevronsUp, color: "text-rose-600", label: "Highest" },
  medium: { icon: GripHorizontal, color: "text-orange-500", label: "Medium" },
  low: { icon: ArrowDown, color: "text-blue-500", label: "Low" },
  lowest: { icon: ChevronsDown, color: "text-blue-400", label: "Lowest" },
};

const STATUS_META: Record<string, any> = {
  todo: { label: "To Do", bgColor: "bg-slate-100 dark:bg-muted/40", textColor: "text-slate-600 dark:text-muted-foreground" },
  in_progress: { label: "In Progress", bgColor: "bg-blue-100 dark:bg-blue-900/30", textColor: "text-blue-600 dark:text-blue-400" },
  review: { label: "Review", bgColor: "bg-purple-100 dark:bg-purple-900/30", textColor: "text-purple-600 dark:text-purple-400" },
  in_review: { label: "Review", bgColor: "bg-purple-100 dark:bg-purple-900/30", textColor: "text-purple-600 dark:text-purple-400" },
  done: { label: "Done", bgColor: "bg-emerald-100 dark:bg-emerald-900/30", textColor: "text-emerald-600 dark:text-emerald-400" },
};

export default function IssueDetailModal({ issueId, onClose }: IssueDetailModalProps) {
  const { data: session } = useSession();
  const { getIssue, updateIssueStatus, deleteIssue, updateIssue, users, reviewIssueSubmission } = useAgileStore();
  const [commentText, setCommentText] = useState("");
  const [isSubmittingComment, setIsSubmittingComment] = useState(false);
  
  // Edit states
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [isEditingPoints, setIsEditingPoints] = useState(false);
  const [titleVal, setTitleVal] = useState("");
  const [descVal, setDescVal] = useState("");
  const [pointsVal, setPointsVal] = useState("");
  
  // Review states
  const [reviewFeedback, setReviewFeedback] = useState("");
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [aiChecking, setAiChecking] = useState(false);
  const [aiResult, setAiResult] = useState<{ percentage: number; checkedAt: string } | null>(null);

  const issue = issueId ? getIssue(issueId) : null;

  useEffect(() => {
    if (issue) {
      setTitleVal(issue.title || "");
      setDescVal(issue.description || "");
      setPointsVal(String(issue.storyPoints || ""));
    }
  }, [issue]);

  if (!issueId || !issue) return null;

  const typeInfo = ISSUE_TYPE_ICONS[issue.type] || ISSUE_TYPE_ICONS.task;
  const prioInfo = PRIORITY_META[issue.priority] || PRIORITY_META.medium;
  const statusInfo = STATUS_META[issue.status] || STATUS_META.todo;

  const handleAddComment = async () => {
    if (!commentText.trim()) return;
    setIsSubmittingComment(true);
    try {
      // For now, we simulate comment addition in the store if it had a comments field
      // The store definition I used doesn't have a specific comments action yet, but I can update the issue
      const currentComments = (issue as any).comments || [];
      const newComment = {
        id: `c${Date.now()}`,
        userId: { id: session?.user?.id || 'u1', fullName: session?.user?.name || 'User' },
        text: commentText,
        createdAt: new Date().toISOString()
      };
      updateIssue(issue.id, { comments: [...currentComments, newComment] } as any);
      setCommentText("");
      toast.success("Comment added");
    } catch (error) {
      toast.error("Failed to add comment");
    } finally {
      setIsSubmittingComment(false);
    }
  };

  const handleUpdateStatus = (newStatus: any) => {
    updateIssueStatus(issue.id, newStatus);
    toast.success("Status updated");
  };

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete this issue?")) return;
    deleteIssue(issue.id);
    onClose();
    toast.success("Issue deleted");
  };

  const saveTitle = () => {
    if (titleVal.trim() && titleVal !== issue.title) updateIssue(issue.id, { title: titleVal.trim() } as any);
    setIsEditingTitle(false);
  };

  const saveDesc = () => {
    if (descVal !== issue.description) updateIssue(issue.id, { description: descVal.trim() } as any);
    setIsEditingDesc(false);
  };

  const savePoints = () => {
    const pts = parseInt(pointsVal, 10);
    if (!isNaN(pts) && pts !== issue.storyPoints) updateIssue(issue.id, { storyPoints: pts } as any);
    setIsEditingPoints(false);
  };

  const runAiCheck = async () => {
    if (!issue?.submissionData?.submissionDescription) return;
    setAiChecking(true);
    try {
      const res = await apiCheckAI(issue.submissionData.submissionDescription);
      setAiResult({ percentage: res.aiPercentage, checkedAt: res.checkedAt });
      toast.success("AI scan complete");
    } catch (err: any) {
      toast.error(err.message || "Failed to run AI check");
    } finally {
      setAiChecking(false);
    }
  };

  const handleReview = async (approved: boolean) => {
    setIsSubmittingReview(true);
    try {
      await reviewIssueSubmission(issue.id, { feedback: reviewFeedback, approved });
      toast.success(approved ? "Submission approved!" : "Changes requested.");
      setReviewFeedback("");
      setAiResult(null);
    } catch (err: any) {
      toast.error(err.message || "Review failed");
    } finally {
      setIsSubmittingReview(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[1000] flex items-start justify-center pt-20 px-4">
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="absolute inset-0 bg-background/80 backdrop-blur-md" 
        onClick={onClose} 
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative z-10 w-full max-w-5xl bg-card border border-border shadow-modal rounded-3xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-muted/20">
          <div className="flex items-center gap-3">
            <div className={cn("p-1.5 rounded-md text-foreground shadow-sm", typeInfo.bgColor)}>
              <typeInfo.icon size={12} strokeWidth={3} />
            </div>
            <span className="text-[12px] text-muted-foreground font-black uppercase tracking-widest">
              {issue.key || `UN-${issue.id.slice(-4).toUpperCase()}`}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="rounded-xl"><History size={18} /></Button>
            <Button variant="ghost" size="icon" className="rounded-xl"><Share2 size={18} /></Button>
            <Button variant="ghost" size="icon" className="rounded-xl text-error hover:text-error hover:bg-error/10" onClick={handleDelete}><Trash2 size={18} /></Button>
            <Button variant="ghost" size="icon" className="rounded-xl"><MoreHorizontal size={18} /></Button>
            <div className="h-6 w-px bg-border mx-2" />
            <Button onClick={onClose} variant="ghost" size="icon" className="rounded-xl">
              <X size={20} />
            </Button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          {/* Main Area */}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {issue.submissionData?.status === 'submitted' && (
              <div className="mb-8 p-5 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="text-sm font-black text-purple-400 uppercase tracking-widest">Awaiting Review</h4>
                  <p className="text-xs text-muted-foreground mt-1">The assignee has submitted work for this task and is waiting for your approval.</p>
                </div>
              </div>
            )}

            {isEditingTitle ? (
              <input 
                autoFocus
                className="w-full bg-background border border-primary/50 outline-none rounded-xl px-4 py-2 text-3xl font-black text-foreground mb-8"
                value={titleVal}
                onChange={e => setTitleVal(e.target.value)}
                onBlur={saveTitle}
                onKeyDown={e => e.key === 'Enter' && saveTitle()}
              />
            ) : (
              <h2 
                onClick={() => setIsEditingTitle(true)}
                className="text-3xl font-black text-foreground mb-8 leading-tight tracking-tight hover:bg-muted/30 p-2 -ml-2 rounded-xl cursor-pointer transition-colors"
              >
                {issue.title}
              </h2>
            )}

            <div className="flex items-center gap-3 mb-10">
              <Button variant="outline" className="rounded-2xl h-10 border-border/50 bg-muted/20 hover:bg-muted/40 font-bold text-xs uppercase tracking-wider">
                <Paperclip size={14} className="mr-2" /> Attach
              </Button>
              <Button variant="outline" className="rounded-2xl h-10 border-border/50 bg-muted/20 hover:bg-muted/40 font-bold text-xs uppercase tracking-wider">
                <Plus size={14} className="mr-2" /> Add Child
              </Button>
            </div>

            <div className="space-y-12">
              <section>
                <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">Description</h3>
                {isEditingDesc ? (
                  <div className="space-y-2">
                    <textarea 
                      autoFocus
                      className="w-full bg-background border border-primary/50 outline-none rounded-2xl p-4 text-[15px] leading-relaxed min-h-[120px] resize-none"
                      value={descVal}
                      onChange={e => setDescVal(e.target.value)}
                    />
                    <div className="flex gap-2">
                      <Button onClick={saveDesc} className="h-8 rounded-lg px-4 text-xs font-bold">Save</Button>
                      <Button variant="ghost" onClick={() => { setDescVal(issue.description || ""); setIsEditingDesc(false); }} className="h-8 rounded-lg px-4 text-xs font-bold">Cancel</Button>
                    </div>
                  </div>
                ) : (
                  <div 
                    onClick={() => setIsEditingDesc(true)}
                    className="p-6 bg-muted/10 rounded-2xl border border-border/50 text-[15px] leading-relaxed text-foreground/80 min-h-[120px] hover:bg-muted/20 cursor-pointer transition-colors"
                  >
                    {issue.description || <span className="italic text-muted-foreground opacity-50 font-medium">Add a detailed description...</span>}
                  </div>
                )}
              </section>

              {/* Review Section */}
              {issue.submissionData?.status === 'submitted' && (
                <section className="p-6 bg-card border border-primary/20 rounded-2xl shadow-xl shadow-primary/5 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[11px] font-black text-primary uppercase tracking-[0.2em] flex items-center gap-2">
                      <Zap size={14} /> Review Submission
                    </h3>
                  </div>

                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Student Notes</p>
                    <div className="p-4 bg-muted/20 rounded-xl text-sm text-foreground/80 border border-border/40 whitespace-pre-wrap">
                      {issue.submissionData.submissionDescription || <span className="italic text-muted-foreground/50">No notes provided.</span>}
                    </div>
                  </div>

                  {issue.submissionData.submissionDescription && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">AI Checker</p>
                        {aiResult && <span className="text-[10px] text-muted-foreground">Checked at {new Date(aiResult.checkedAt).toLocaleTimeString()}</span>}
                      </div>
                      
                      {!aiResult ? (
                        <Button 
                          onClick={runAiCheck} 
                          disabled={aiChecking}
                          variant="outline" 
                          className="w-full h-12 rounded-xl border-dashed border-primary/30 text-primary hover:bg-primary/5 font-black text-xs uppercase tracking-widest"
                        >
                          {aiChecking ? <Loader2 size={16} className="animate-spin mr-2" /> : <Zap size={16} className="mr-2" />}
                          Run AI Scan
                        </Button>
                      ) : (
                        <div className={cn(
                          "p-4 rounded-xl border flex items-center justify-between",
                          aiResult.percentage > 60 ? "bg-red-500/10 border-red-500/20 text-red-400" :
                          aiResult.percentage > 30 ? "bg-orange-500/10 border-orange-500/20 text-orange-400" :
                          "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                        )}>
                          <div>
                            <p className="text-xs font-black uppercase tracking-widest">
                              {aiResult.percentage}% AI Generated
                            </p>
                            <p className="text-[10px] opacity-80 mt-1">
                              {aiResult.percentage > 60 ? 'High probability of AI-generated content.' : 
                               aiResult.percentage > 30 ? 'Moderate AI signals detected.' : 
                               'Submission appears predominantly human-written.'}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Feedback</p>
                    <textarea 
                      value={reviewFeedback}
                      onChange={e => setReviewFeedback(e.target.value)}
                      placeholder="Provide constructive feedback..."
                      className="w-full p-4 bg-muted/10 border border-border/50 rounded-xl text-sm outline-none focus:border-primary focus:bg-background transition-all resize-none min-h-[100px]"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button 
                      onClick={() => handleReview(true)}
                      disabled={isSubmittingReview}
                      className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-widest h-12 rounded-xl"
                    >
                      {isSubmittingReview ? <Loader2 className="animate-spin" size={16} /> : "Approve & Mark Done"}
                    </Button>
                    <Button 
                      onClick={() => handleReview(false)}
                      disabled={isSubmittingReview || !reviewFeedback.trim()}
                      variant="outline"
                      className="flex-1 border-red-500/30 text-red-400 hover:bg-red-500/10 font-black text-xs uppercase tracking-widest h-12 rounded-xl"
                    >
                      Request Changes
                    </Button>
                  </div>
                </section>
              )}

              <section>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.2em]">Activity</h3>
                </div>

                <div className="flex gap-4 mb-8">
                  <AgileAvatar user={{ id: session?.user?.id || 'u1', name: session?.user?.name || 'User' }} size="sm" />
                  <div className="flex-1 space-y-3">
                    <textarea 
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder="Add a comment..."
                      className="w-full p-4 bg-muted/10 border border-border/50 rounded-2xl text-[14px] outline-none focus:border-primary focus:bg-background transition-all resize-none min-h-[100px]"
                    />
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleAddComment} 
                        disabled={!commentText.trim() || isSubmittingComment}
                        className="rounded-xl h-9 px-6 bg-primary font-black text-[11px] uppercase tracking-wider"
                      >
                        {isSubmittingComment ? <Loader2 size={14} className="animate-spin" /> : "Save"}
                      </Button>
                      <Button variant="ghost" onClick={() => setCommentText("")} className="rounded-xl h-9 font-bold text-xs">Cancel</Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 pb-10">
                  {(issue as any).comments?.slice().reverse().map((comment: any, i: number) => (
                    <div key={i} className="flex gap-4 animate-in fade-in slide-in-from-left-2 duration-500">
                      <AgileAvatar user={comment.userId} size="sm" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-[13px] font-black text-foreground">{comment.userId?.fullName || comment.userId?.name || 'User'}</span>
                          <span className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-tight">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="p-4 bg-muted/5 border border-border/30 rounded-2xl text-[14px] text-foreground/90 leading-relaxed shadow-sm">
                          {comment.text}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-[300px] shrink-0 bg-muted/5 border-l border-border flex flex-col p-8 overflow-y-auto custom-scrollbar">
            <div className="mb-8">
              <div className="relative group">
                <div className={cn(
                  "flex items-center h-9 px-4 rounded-xl cursor-pointer hover:brightness-95 transition-all w-full justify-between shadow-sm border border-black/5",
                  statusInfo.bgColor, statusInfo.textColor
                )}>
                  <span className="font-black text-[10px] uppercase tracking-[0.1em]">{statusInfo.label}</span>
                  <ChevronDown size={14} />
                </div>
                <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border shadow-overlay rounded-2xl p-2 hidden group-hover:block z-50">
                   {['todo', 'in_progress', 'in_review', 'done'].map(s => (
                     <button 
                       key={s} 
                       onClick={() => handleUpdateStatus(s)}
                       className="w-full text-left px-3 py-2 rounded-xl text-[11px] font-black uppercase tracking-wider hover:bg-muted transition-colors"
                     >
                       {STATUS_META[s].label}
                     </button>
                   ))}
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <section>
                <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-4">Details</h4>
                <div className="space-y-5">
                  <DetailRow label="Assignee">
                    <div className="relative group/assignee">
                      <div className="flex items-center gap-3 p-1.5 -ml-1.5 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                        <AgileAvatar user={issue.assignee} size="sm" />
                        <span className="text-[13px] font-bold text-foreground">
                          {issue.assignee?.name || issue.assignee?.fullName || "Unassigned"}
                        </span>
                        <ChevronDown size={14} className="opacity-0 group-hover/assignee:opacity-100 transition-opacity text-muted-foreground" />
                      </div>
                      <div className="absolute top-full left-0 mt-1 w-48 bg-card border border-border shadow-overlay rounded-2xl p-2 hidden group-hover/assignee:block z-50 max-h-48 overflow-y-auto custom-scrollbar">
                        <button onClick={() => updateIssue(issue.id, { assignee: undefined } as any)} className="w-full text-left px-3 py-2 rounded-xl text-[12px] font-bold hover:bg-muted transition-colors flex items-center gap-2">
                          <AgileAvatar user={null} size="xs" /> Unassigned
                        </button>
                        {users.map(u => (
                          <button key={u.id} onClick={() => updateIssue(issue.id, { assignee: u } as any)} className="w-full text-left px-3 py-2 rounded-xl text-[12px] font-bold hover:bg-muted transition-colors flex items-center gap-2">
                            <AgileAvatar user={u} size="xs" /> {u.name || u.fullName}
                          </button>
                        ))}
                      </div>
                    </div>
                  </DetailRow>

                  <DetailRow label="Priority">
                    <div className="relative group/prio">
                      <div className="flex items-center gap-3 p-1.5 -ml-1.5 rounded-lg hover:bg-muted/50 cursor-pointer transition-colors">
                        <div className={cn(prioInfo.color)}>
                          <prioInfo.icon size={16} strokeWidth={2.5} />
                        </div>
                        <span className="text-[13px] font-bold text-foreground">{prioInfo.label}</span>
                        <ChevronDown size={14} className="opacity-0 group-hover/prio:opacity-100 transition-opacity text-muted-foreground" />
                      </div>
                      <div className="absolute top-full left-0 mt-1 w-40 bg-card border border-border shadow-overlay rounded-2xl p-2 hidden group-hover/prio:block z-50">
                        {Object.entries(PRIORITY_META).filter(([k]) => k !== 'highest').map(([k, v]) => (
                          <button key={k} onClick={() => updateIssue(issue.id, { priority: k } as any)} className="w-full text-left px-3 py-2 rounded-xl text-[12px] font-bold hover:bg-muted transition-colors flex items-center gap-3">
                            <div className={cn(v.color)}><v.icon size={14} strokeWidth={2.5} /></div>
                            {v.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </DetailRow>

                  <DetailRow label="Points">
                    {isEditingPoints ? (
                      <input 
                        autoFocus
                        type="number"
                        min="0"
                        className="w-16 h-10 bg-background border border-primary/50 outline-none rounded-2xl text-[13px] font-black text-center"
                        value={pointsVal}
                        onChange={e => setPointsVal(e.target.value)}
                        onBlur={savePoints}
                        onKeyDown={e => e.key === 'Enter' && savePoints()}
                      />
                    ) : (
                      <div 
                        onClick={() => setIsEditingPoints(true)}
                        className="w-12 h-10 flex items-center justify-center bg-muted/50 border border-border/50 rounded-2xl text-[13px] font-black text-foreground hover:border-primary/50 cursor-pointer transition-colors"
                      >
                        {issue.storyPoints || "-"}
                      </div>
                    )}
                  </DetailRow>
                </div>
              </section>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function DetailRow({ label, children }: { label: string, children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[100px_1fr] items-center gap-3">
      <span className="text-[11px] font-black text-muted-foreground/60 uppercase tracking-wider">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
