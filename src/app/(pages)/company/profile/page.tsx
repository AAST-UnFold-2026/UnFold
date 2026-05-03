"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { ProtectedRoute } from "@/components/layout/protected-route";
import {
  Building2, Camera, X, Globe, Users, MapPin, CheckCircle, Leaf, Heart, Briefcase,
  Smile, Edit2, Save, Plus, ArrowUpRight, ExternalLink, Calendar, Map, Mail, Image as ImageIcon, Video, FileText,
  TrendingUp, Eye, Search, BarChart3, GraduationCap, Quote, Loader2, Send, Trash2
} from '@/lib/icons';
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, animate } from "framer-motion";
import Cropper from "react-easy-crop";
import getCroppedImg from "@/lib/crop-image";
import { useSession } from "next-auth/react";
import { getProfile, uploadAvatar as apiUploadAvatar, resolveAvatarUrl, updateProfile } from "@/services/profile.services";
import { apiGetTasks, apiCreateTask } from "@/services/task.services";
import { apiCreatePost, apiGetPosts, apiCreateEvent, apiGetEvents, apiCreateNewsletter, apiGetNewsletters } from "@/services/content.services";
import { apiGetGallery, apiUploadGalleryImage, apiDeleteGalleryImage, GalleryImage } from "@/services/gallery.services";
import { resolveAvatarUrl as resolveUploadUrl } from "@/services/profile.services";

const MOCK_DATA = {
  industry: "",
  location: "",
  followers: "0 followers",
  employeeCount: "0 employees",
  connectionsText: "No connections yet",
  overview: "",
  website: "https://www.orange.eg/en/",
  companySize: "",
  headquarters: "",
  specialties: "",
  locations: [] as { title: string; address: string; mapQuery: string }[],
  commitments: [] as { title: string; description: string; iconName: string }[],
  testimonials: [] as { quote: string; authorName: string; authorTitle: string; authorAvatar?: string }[],
};

const TABS = ['Home', 'About', 'Posts', 'Jobs', 'Life', 'People', 'Events', 'Newsletter'];

// --- ANIMATION VARIANTS ---
const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  },
  exit: { opacity: 0, transition: { duration: 0.1 } }
} as const;

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
} as const;

export default function CompanyProfile() {
  const { data: session } = useSession();
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [profileData, setProfileData] = useState(MOCK_DATA);
  const [companyId, setCompanyId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('Home');
  const avatarInputRef = useRef<HTMLInputElement>(null);

  /* ── Jobs State ── */
  const [jobs, setJobs] = useState<any[]>([]);
  const [jobsLoading, setJobsLoading] = useState(false);

  /* ── Job Form State ── */
  const [jobForm, setJobForm] = useState({ title: '', workplaceType: 'Remote', jobType: 'Full-time', description: '', careerField: 'Frontend Development' });
  const [isPostingJob, setIsPostingJob] = useState(false);

  /* ── Modal States ── */
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [letterModalOpen, setLetterModalOpen] = useState(false);
  const [jobModalOpen, setJobModalOpen] = useState(false);
  const [locationModalOpen, setLocationModalOpen] = useState(false);

  /* ── Posts State ── */
  const [posts, setPosts] = useState<any[]>([]);
  const [postsLoading, setPostsLoading] = useState(false);
  const [postText, setPostText] = useState('');
  const [postFiles, setPostFiles] = useState<File[]>([]);
  const [isSubmittingPost, setIsSubmittingPost] = useState(false);

  /* ── Events State ── */
  const [events, setEvents] = useState<any[]>([]);
  const [eventsLoading, setEventsLoading] = useState(false);
  const [eventForm, setEventForm] = useState({ title: '', date: '', time: '', location: '', isLive: false });
  const [isSubmittingEvent, setIsSubmittingEvent] = useState(false);

  /* ── Newsletters State ── */
  const [newsletters, setNewsletters] = useState<any[]>([]);
  const [newslettersLoading, setNewslettersLoading] = useState(false);
  const [newsletterForm, setNewsletterForm] = useState({ title: '', description: '', frequency: 'Monthly' });
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);
  
  /* ── Gallery State ── */
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [galleryLoading, setGalleryLoading] = useState(false);
  const [galleryModalOpen, setGalleryModalOpen] = useState(false);
  const [galleryForm, setGalleryForm] = useState({ title: '', description: '', category: 'Office Life', isFeatured: false });
  const [galleryFile, setGalleryFile] = useState<File | null>(null);
  const [isSubmittingGallery, setIsSubmittingGallery] = useState(false);

  /* ── Location Search State ── */
  const [locationSearch, setLocationSearch] = useState('');
  const [locationSuggestions, setLocationSuggestions] = useState<any[]>([]);
  const [locationLoading, setLocationLoading] = useState(false);
  const locationSearchRef = useRef<HTMLInputElement>(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const suggestionsDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── Cropper State ── */
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<{ x: number; y: number; width: number; height: number } | null>(null);

  useEffect(() => {
    let cancelled = false;
    getProfile()
      .then((p) => {
        if (!cancelled) {
          if (p.avatarUrl) setAvatarUrl(resolveAvatarUrl(p.avatarUrl));
          if (p.id) setCompanyId(p.id);
          setProfileData(prev => ({
            ...prev,
            industry: p.industry || prev.industry,
            location: p.location || prev.location,
            overview: p.overview || prev.overview,
            website: p.website || prev.website,
            companySize: p.companySize || prev.companySize,
            headquarters: p.headquarters || prev.headquarters,
            specialties: p.specialties || prev.specialties,
            locations: p.locations || [],
            commitments: p.commitments || [],
            testimonials: p.testimonials || [],
          }));
        }
      })
      .catch(() => { });
    return () => { cancelled = true; };
  }, []);

  /* Fetch company jobs whenever Jobs tab is opened */
  useEffect(() => {
    if (session?.user) {
      const id = (session.user as any).companyId || session.user.id;
      setCompanyId(id);
    }
  }, [session]);

  useEffect(() => {
    if (activeTab !== 'Jobs' || !companyId) return;
    setJobsLoading(true);
    apiGetTasks({ companyId })
      .then((data) => setJobs(Array.isArray(data.tasks) ? data.tasks : []))
      .catch(() => setJobs([]))
      .finally(() => setJobsLoading(false));
  }, [activeTab, companyId]);

  /* Fetch posts on Home or Posts tab */
  useEffect(() => {
    if ((activeTab !== 'Posts' && activeTab !== 'Home') || !companyId) return;
    setPostsLoading(true);
    apiGetPosts({ companyId })
      .then((data) => setPosts(Array.isArray(data) ? data : []))
      .catch(() => setPosts([]))
      .finally(() => setPostsLoading(false));
  }, [activeTab, companyId]);

  /* Fetch events on Events tab */
  useEffect(() => {
    if (activeTab !== 'Events' || !companyId) return;
    setEventsLoading(true);
    apiGetEvents({ companyId })
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .catch(() => setEvents([]))
      .finally(() => setEventsLoading(false));
  }, [activeTab, companyId]);

  /* Fetch newsletters on Newsletter tab */
  useEffect(() => {
    if (activeTab !== 'Newsletter' || !companyId) return;
    setNewslettersLoading(true);
    apiGetNewsletters({ companyId })
      .then((data) => setNewsletters(Array.isArray(data) ? data : []))
      .catch(() => setNewsletters([]))
      .finally(() => setNewslettersLoading(false));
  }, [activeTab, companyId]);

  /* Fetch gallery on Life tab */
  useEffect(() => {
    if (activeTab !== 'Life' || !companyId) return;
    setGalleryLoading(true);
    apiGetGallery(companyId)
      .then((data) => setGallery(data))
      .catch(() => setGallery([]))
      .finally(() => setGalleryLoading(false));
  }, [activeTab, companyId]);

  async function handlePostJob() {
    if (!jobForm.title.trim()) { alert('Job title is required'); return; }
    if (!jobForm.description.trim()) { alert('Description is required'); return; }
    setIsPostingJob(true);
    try {
      await apiCreateTask({
        title: jobForm.title,
        description: jobForm.description,
        careerField: jobForm.careerField,
        storyPoints: 3,
        tags: [jobForm.workplaceType, jobForm.jobType],
        rubric: [{ criterion: 'Quality', weight: 100, description: 'Overall quality of work' }],
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      });
      setJobModalOpen(false);
      setJobForm({ title: '', workplaceType: 'Remote', jobType: 'Full-time', description: '', careerField: 'Frontend Development' });
      if (companyId) {
        apiGetTasks({ companyId }).then((data) => setJobs(Array.isArray(data.tasks) ? data.tasks : [])).catch(() => { });
      }
    } catch (err: any) {
      alert(err.message || 'Failed to post job');
    } finally {
      setIsPostingJob(false);
    }
  }

  async function handleSubmitPost() {
    if (!postText.trim() && postFiles.length === 0) { alert('Post text or media is required'); return; }
    setIsSubmittingPost(true);
    try {
      const formData = new FormData();
      formData.append('text', postText);
      postFiles.forEach(file => {
        formData.append('files', file);
      });

      const created = await apiCreatePost(formData);
      setPosts(prev => [created, ...prev]);
      setPostText('');
      setPostFiles([]);
      setPostModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to create post');
    } finally {
      setIsSubmittingPost(false);
    }
  }

  async function handleSubmitEvent() {
    if (!eventForm.title.trim()) { alert('Event title is required'); return; }
    if (!eventForm.date) { alert('Event date is required'); return; }
    setIsSubmittingEvent(true);
    try {
      const created = await apiCreateEvent(eventForm);
      setEvents(prev => [created, ...prev]);
      setEventForm({ title: '', date: '', time: '', location: '', isLive: false });
      setEventModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to create event');
    } finally {
      setIsSubmittingEvent(false);
    }
  }

  async function handleSubmitNewsletter() {
    if (!newsletterForm.title.trim()) { alert('Newsletter title is required'); return; }
    setIsSubmittingNewsletter(true);
    try {
      const created = await apiCreateNewsletter(newsletterForm);
      setNewsletters(prev => [created, ...prev]);
      setNewsletterForm({ title: '', description: '', frequency: 'Monthly' });
      setLetterModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Failed to create newsletter');
    } finally {
      setIsSubmittingNewsletter(false);
    }
  }

  async function handleSubmitGallery() {
    if (!galleryFile) { alert('Please select an image'); return; }
    setIsSubmittingGallery(true);
    try {
      const formData = new FormData();
      formData.append('image', galleryFile);
      formData.append('title', galleryForm.title);
      formData.append('description', galleryForm.description);
      formData.append('category', galleryForm.category);
      formData.append('isFeatured', String(galleryForm.isFeatured));

      const created = await apiUploadGalleryImage(formData);
      setGallery(prev => [created, ...prev]);
      setGalleryModalOpen(false);
      setGalleryFile(null);
      setGalleryForm({ title: '', description: '', category: 'Office Life', isFeatured: false });
    } catch (err: any) {
      alert(err.message || 'Failed to upload image');
    } finally {
      setIsSubmittingGallery(false);
    }
  }

  async function handleDeleteGallery(id: string) {
    if (!confirm('Are you sure you want to delete this photo?')) return;
    try {
      await apiDeleteGalleryImage(id);
      setGallery(prev => prev.filter(img => img._id !== id));
    } catch (err: any) {
      alert(err.message || 'Failed to delete image');
    }
  }

  /* Google Maps Places Autocomplete — loads SDK dynamically when key is set */
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
    if (!key || document.getElementById('gmap-script')) return;
    const script = document.createElement('script');
    script.id = 'gmap-script';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&libraries=places`;
    script.async = true;
    document.head.appendChild(script);
  }, []);

  function handleLocationSearchChange(val: string) {
    setLocationSearch(val);
    setLocationSuggestions([]);
    if (suggestionsDebounceRef.current) clearTimeout(suggestionsDebounceRef.current);
    if (!val.trim() || val.length < 3) return;
    suggestionsDebounceRef.current = setTimeout(() => {
      const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY;
      if (!key || !(window as any).google?.maps?.places) {
        // No API key or SDK not loaded — offer the typed text as the only option
        setLocationSuggestions([{ description: val, place_id: 'manual' }]);
        return;
      }
      setLocationLoading(true);
      const service = new (window as any).google.maps.places.AutocompleteService();
      service.getPlacePredictions(
        { input: val, types: ['geocode'] },
        (predictions: any[], status: string) => {
          setLocationLoading(false);
          if (status === 'OK' && predictions) {
            setLocationSuggestions(predictions);
          } else {
            setLocationSuggestions([{ description: val, place_id: 'manual' }]);
          }
        }
      );
    }, 350);
  }


  function handleSelectLocation(suggestion: any) {
    const address = suggestion.description;
    const updatedLocations = [...profileData.locations, { title: 'Office', address, mapQuery: address }];
    setProfileData(prev => ({ ...prev, locations: updatedLocations }));
    setLocationSearch(address);
    setLocationSuggestions([]);
    // Save to backend
    updateProfile({ locations: updatedLocations }).catch(() => { });
    setLocationModalOpen(false);
  }



  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) { alert('Please select an image file'); return; }
    if (file.size > 5 * 1024 * 1024) { alert('File size must be less than 5MB'); return; }

    const reader = new FileReader();
    reader.addEventListener("load", () => {
      setImageToCrop(reader.result?.toString() || null);
      setCropModalOpen(true);
    });
    reader.readAsDataURL(file);
    if (avatarInputRef.current) avatarInputRef.current.value = "";
  }

  const onCropComplete = useCallback((croppedArea: any, croppedAreaPixels: any) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  async function handleCropAccept() {
    if (!imageToCrop || !croppedAreaPixels) return;
    try {
      const croppedImageFile = await getCroppedImg(imageToCrop, croppedAreaPixels);
      if (!croppedImageFile) throw new Error("Failed to crop image");

      const previewUrl = URL.createObjectURL(croppedImageFile);
      setAvatarUrl(previewUrl);
      setCropModalOpen(false);

      const res = await apiUploadAvatar(croppedImageFile);
      if (res.avatarUrl) setAvatarUrl(res.avatarUrl);
    } catch (err: any) { alert(`Upload failed: ${err.message}`); }
  }

  const companyName = session?.user?.name || session?.user?.firstName || "My Company";

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateProfile({
        industry: profileData.industry,
        location: profileData.location,
        overview: profileData.overview,
        website: profileData.website,
        companySize: profileData.companySize,
        headquarters: profileData.headquarters,
        specialties: profileData.specialties,
        locations: profileData.locations,
        commitments: profileData.commitments,
        testimonials: profileData.testimonials,
      });
      setIsEditing(false);
    } catch (err) {
      alert("Failed to save profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  function formatJobDate(dateStr: string) {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return 'Today';
    if (diff === 1) return '1 day ago';
    if (diff < 7) return `${diff} days ago`;
    if (diff < 14) return '1 week ago';
    return `${Math.floor(diff / 7)} weeks ago`;
  }

  return (
    <ProtectedRoute requiredRoles={["company"]}>

      {/* ── MODALS ── */}
      <AnimatePresence>

        {/* Logo Cropper Modal */}
        {cropModalOpen && imageToCrop && (
          <ModalWrapper onClose={() => setCropModalOpen(false)} title="Upload Logo" icon={<Camera />}>
            <div className="relative w-full h-[380px] bg-black">
              <Cropper image={imageToCrop} crop={crop} zoom={zoom} aspect={1} cropShape="round" showGrid={false} onCropChange={setCrop} onCropComplete={onCropComplete} onZoomChange={setZoom} />
            </div>
            <div className="p-6 bg-card">
              <div className="flex gap-3 pt-2">
                <button onClick={() => setCropModalOpen(false)} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground/70 bg-secondary hover:bg-secondary/80 transition-colors text-sm">Cancel</button>
                <button onClick={handleCropAccept} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground bg-primary hover:bg-primary/90 transition-colors text-sm">Apply Logo</button>
              </div>
            </div>
          </ModalWrapper>
        )}

        {/* Create Post Modal */}
        {postModalOpen && (
          <ModalWrapper onClose={() => { setPostModalOpen(false); setPostText(''); setPostFiles([]); }} title="Create a Post" icon={<Edit2 />}>
            <div className="p-6 bg-card space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-foreground overflow-hidden flex-shrink-0">
                  {avatarUrl ? <img src={avatarUrl} alt="Logo" className="w-full h-full object-cover" /> : companyName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-[15px]">{companyName}</h4>
                  <p className="text-[12px] text-foreground/50">Visible to everyone</p>
                </div>
              </div>
              <textarea
                value={postText}
                onChange={e => setPostText(e.target.value)}
                placeholder="What do you want to talk about?"
                className="w-full h-32 bg-transparent text-[15px] text-foreground placeholder-muted-foreground outline-none resize-none leading-relaxed"
                autoFocus
              />
              
              {/* Selected Files Preview */}
              {postFiles.length > 0 && (
                <div className="flex flex-wrap gap-2 py-2">
                  {postFiles.map((file, idx) => (
                    <div key={idx} className="bg-muted/30 border border-border rounded-lg px-3 py-2 flex items-center gap-2 relative group">
                      <div className="text-primary">
                        {file.type.startsWith('image/') ? <ImageIcon size={14} /> : file.type.startsWith('video/') ? <Video size={14} /> : <FileText size={14} />}
                      </div>
                      <span className="text-[12px] font-bold text-foreground/80 truncate max-w-[120px]">{file.name}</span>
                      <button 
                        onClick={() => setPostFiles(prev => prev.filter((_, i) => i !== idx))}
                        className="p-1 hover:bg-red-500/20 text-red-500 rounded-full transition-colors"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4 text-foreground/50 pt-4 border-t border-border">
                <label className="hover:text-primary transition-colors flex items-center gap-2 text-[14px] font-semibold cursor-pointer">
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*" 
                    multiple 
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setPostFiles(prev => [...prev, ...files]);
                    }} 
                  />
                  <ImageIcon size={18} /> Photo
                </label>
                <label className="hover:text-primary transition-colors flex items-center gap-2 text-[14px] font-semibold cursor-pointer">
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="video/*" 
                    multiple 
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setPostFiles(prev => [...prev, ...files]);
                    }} 
                  />
                  <Video size={18} /> Video
                </label>
                <label className="hover:text-primary transition-colors flex items-center gap-2 text-[14px] font-semibold cursor-pointer">
                  <input 
                    type="file" 
                    className="hidden" 
                    accept=".pdf,.doc,.docx" 
                    multiple 
                    onChange={(e) => {
                      const files = Array.from(e.target.files || []);
                      setPostFiles(prev => [...prev, ...files]);
                    }} 
                  />
                  <FileText size={18} /> Document
                </label>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border mt-4">
                <button onClick={() => { setPostModalOpen(false); setPostText(''); setPostFiles([]); }} disabled={isSubmittingPost} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground/70 bg-secondary hover:bg-secondary/80 transition-colors text-sm disabled:opacity-50">Cancel</button>
                <button onClick={handleSubmitPost} disabled={isSubmittingPost || (!postText.trim() && postFiles.length === 0)} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground bg-primary hover:bg-primary/90 transition-colors text-sm disabled:opacity-50 flex items-center justify-center gap-2">
                  {isSubmittingPost ? <><span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />Posting...</> : <><Send size={14} />Post</>}
                </button>
              </div>
            </div>
          </ModalWrapper>
        )}

        {/* Create Event Modal */}
        {eventModalOpen && (
          <ModalWrapper onClose={() => { setEventModalOpen(false); setEventForm({ title: '', date: '', time: '', location: '', isLive: false }); }} title="Create an Event" icon={<Calendar />}>
            <div className="p-6 bg-card space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Event Title</label>
                  <input type="text" value={eventForm.title} onChange={e => setEventForm({ ...eventForm, title: e.target.value })} placeholder="e.g. Developer Conference 2026" className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Date</label>
                    <input type="date" value={eventForm.date} onChange={e => setEventForm({ ...eventForm, date: e.target.value })} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary [color-scheme:dark]" />
                  </div>
                  <div>
                    <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Time</label>
                    <input type="time" value={eventForm.time} onChange={e => setEventForm({ ...eventForm, time: e.target.value })} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary [color-scheme:dark]" />
                  </div>
                </div>
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Location / Stream URL</label>
                  <input type="text" value={eventForm.location} onChange={e => setEventForm({ ...eventForm, location: e.target.value })} placeholder="e.g. London, UK or https://stream.example.com" className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary" />
                </div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" checked={eventForm.isLive} onChange={e => setEventForm({ ...eventForm, isLive: e.target.checked })} className="w-4 h-4 accent-primary" />
                  <span className="text-[14px] text-foreground/70 font-medium">This is a live / virtual event</span>
                </label>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border mt-4">
                <button onClick={() => setEventModalOpen(false)} disabled={isSubmittingEvent} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground/70 bg-secondary hover:bg-secondary/80 transition-colors text-sm disabled:opacity-50">Cancel</button>
                <button onClick={handleSubmitEvent} disabled={isSubmittingEvent} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground bg-primary hover:bg-primary/90 transition-colors text-sm disabled:opacity-60 flex items-center justify-center gap-2">
                  {isSubmittingEvent ? <><span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />Publishing...</> : 'Publish Event'}
                </button>
              </div>
            </div>
          </ModalWrapper>
        )}

        {/* Create Newsletter Modal */}
        {letterModalOpen && (
          <ModalWrapper onClose={() => { setLetterModalOpen(false); setNewsletterForm({ title: '', description: '', frequency: 'Monthly' }); }} title="Create Newsletter" icon={<Mail />}>
            <div className="p-6 bg-card space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Newsletter Title</label>
                  <input type="text" value={newsletterForm.title} onChange={e => setNewsletterForm({ ...newsletterForm, title: e.target.value })} placeholder="e.g. The Monthly Tech-In" className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Description</label>
                  <textarea value={newsletterForm.description} onChange={e => setNewsletterForm({ ...newsletterForm, description: e.target.value })} placeholder="What is this newsletter about?" className="w-full h-24 bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary resize-none" />
                </div>
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Frequency</label>
                  <select value={newsletterForm.frequency} onChange={e => setNewsletterForm({ ...newsletterForm, frequency: e.target.value })} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary appearance-none">
                    <option>Daily</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>Quarterly</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border mt-4">
                <button onClick={() => setLetterModalOpen(false)} disabled={isSubmittingNewsletter} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground/70 bg-secondary hover:bg-secondary/80 transition-colors text-sm disabled:opacity-50">Cancel</button>
                <button onClick={handleSubmitNewsletter} disabled={isSubmittingNewsletter} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground bg-primary hover:bg-primary/90 transition-colors text-sm disabled:opacity-60 flex items-center justify-center gap-2">
                  {isSubmittingNewsletter ? <><span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />Launching...</> : 'Launch Newsletter'}
                </button>
              </div>
            </div>
          </ModalWrapper>
        )}

        {/* Location Picker Modal */}
        {locationModalOpen && (
          <ModalWrapper onClose={() => { setLocationModalOpen(false); setLocationSearch(''); setLocationSuggestions([]); }} title="Add Location" icon={<MapPin />}>
            <div className="p-6 bg-card space-y-4">
              <p className="text-[13px] text-foreground/50 font-medium">Search for your headquarters or office address.</p>
              <div className="relative">
                <div className="flex items-center gap-3 bg-muted/20 border border-border rounded-xl px-4 py-3 focus-within:border-violet-500 transition-colors">
                  <Search size={16} className="text-foreground/40 flex-shrink-0" />
                  <input
                    ref={locationSearchRef}
                    autoFocus
                    type="text"
                    value={locationSearch}
                    onChange={e => handleLocationSearchChange(e.target.value)}
                    placeholder="Search address, city, or country..."
                    className="flex-1 bg-transparent text-[14px] text-foreground outline-none placeholder-muted-foreground"
                  />
                  {locationLoading && <span className="w-4 h-4 border-2 border-primary/20 border-t-violet-500 rounded-full animate-spin flex-shrink-0" />}
                </div>
                {locationSuggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-muted/20 border border-border rounded-xl overflow-hidden shadow-2xl z-50">
                    {locationSuggestions.map((s: any, i) => (
                      <button
                        key={s.place_id || i}
                        onClick={() => handleSelectLocation(s)}
                        className="w-full flex items-center gap-3 px-4 py-3.5 text-left hover:bg-primary/10 transition-colors border-b border-border last:border-0"
                      >
                        <MapPin size={14} className="text-primary flex-shrink-0" />
                        <span className="text-[14px] text-foreground/90 font-medium">{s.description}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              {!process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY && (
                <p className="text-[12px] text-amber-400/70 bg-amber-400/10 border border-amber-400/20 rounded-lg px-3 py-2">
                  💡 Add <code className="font-mono">NEXT_PUBLIC_GOOGLE_MAPS_KEY</code> to your <code>.env</code> for Google Places autocomplete. Typing and pressing Enter will still save the location.
                </p>
              )}
              <div className="flex gap-3 pt-2">
                <button onClick={() => { setLocationModalOpen(false); setLocationSearch(''); setLocationSuggestions([]); }} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground/70 bg-secondary hover:bg-secondary/80 transition-colors text-sm">Cancel</button>
                <button
                  onClick={() => locationSearch.trim() && handleSelectLocation({ description: locationSearch, place_id: 'manual' })}
                  disabled={!locationSearch.trim()}
                  className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground bg-primary hover:bg-primary/90 transition-colors text-sm disabled:opacity-50"
                >
                  Save Location
                </button>
              </div>
            </div>
          </ModalWrapper>
        )}

        {/* Create Job/Task Modal */}
        {jobModalOpen && (
          <ModalWrapper onClose={() => setJobModalOpen(false)} title="Post a New Job/Task" icon={<Briefcase />}>
            <div className="p-6 bg-card space-y-5">
              <div className="space-y-4">
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Job Title</label>
                  <input type="text" value={jobForm.title} onChange={e => setJobForm({ ...jobForm, title: e.target.value })} placeholder="e.g. Senior Frontend Engineer" className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Career Field</label>
                  <select
                    value={jobForm.careerField}
                    onChange={e => setJobForm({ ...jobForm, careerField: e.target.value })}
                    className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary appearance-none"
                  >
                    <option>Frontend Development</option>
                    <option>Backend Development</option>
                    <option>Full Stack Development</option>
                    <option>AI & Machine Learning</option>
                    <option>Data Analysis</option>
                    <option>Cloud Engineering</option>
                    <option>Mobile Development</option>
                    <option>UI/UX Design</option>
                    <option>Marketing</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Workplace Type</label>
                    <select value={jobForm.workplaceType} onChange={e => setJobForm({ ...jobForm, workplaceType: e.target.value })} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary appearance-none">
                      <option>Remote</option>
                      <option>On-site</option>
                      <option>Hybrid</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Job Type</label>
                    <select value={jobForm.jobType} onChange={e => setJobForm({ ...jobForm, jobType: e.target.value })} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary appearance-none">
                      <option>Full-time</option>
                      <option>Contract</option>
                      <option>Task-based</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Description</label>
                  <textarea value={jobForm.description} onChange={e => setJobForm({ ...jobForm, description: e.target.value })} placeholder="Describe the role and responsibilities..." className="w-full h-32 bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary resize-none" />
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border mt-4">
                <button onClick={() => setJobModalOpen(false)} disabled={isPostingJob} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground/70 bg-secondary hover:bg-secondary/80 transition-colors text-sm disabled:opacity-50">Cancel</button>
                <button onClick={handlePostJob} disabled={isPostingJob} className="flex-1 py-3 px-4 rounded-xl font-bold text-foreground bg-primary hover:bg-primary/90 transition-colors text-sm disabled:opacity-60 flex items-center justify-center gap-2">
                  {isPostingJob ? <><span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin inline-block" />Posting...</> : 'Post Job'}
                </button>
              </div>
            </div>
          </ModalWrapper>
        )}

      </AnimatePresence>


      {/* Main Page Background */}
      <div className="min-h-screen text-foreground font-sans pb-20 pt-32 px-6 selection:bg-primary/30">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_315px] gap-6 items-start">

          {/* ── LEFT COLUMN ── */}
          <div className="flex flex-col gap-5">

            {/* PRIVATE OWNER ANALYTICS BANNER */}
            <AnimatePresence>
              {isEditing && (
                <motion.div initial={{ opacity: 0, y: -20, height: 0 }} animate={{ opacity: 1, y: 0, height: 'auto' }} exit={{ opacity: 0, y: -20, height: 0 }} className="bg-card border border-border rounded-3xl p-6 shadow-2xl overflow-hidden relative group">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"></div>
                  <div className="flex items-center justify-between mb-6 relative z-10">
                    <h3 className="text-foreground font-display font-black text-[15px] flex items-center gap-3 uppercase tracking-tight">
                      <BarChart3 className="text-primary" size={18} /> Owner Analytics Overview
                    </h3>
                    <span className="bg-primary/10 text-primary text-[10px] uppercase tracking-[0.4em] font-black px-3 py-1.5 rounded-full border border-primary/20">Private to you</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 relative z-10">
                    <div className="bg-muted/20 border border-border rounded-2xl p-5 hover:border-primary/20 transition-colors group/stat">
                      <div className="flex items-center gap-2 text-muted-foreground/60 text-[10px] font-black uppercase tracking-[0.4em] mb-3"><Eye size={14} className="group-hover/stat:text-primary transition-colors" /> Page Views</div>
                      <div className="text-foreground font-display font-black text-[28px] tracking-tight"><AnimatedCounter from={0} to={14291} /></div>
                      <div className="text-success text-[10px] font-black uppercase tracking-[0.1em] mt-2 flex items-center gap-1"><TrendingUp size={12} /> +12% this week</div>
                    </div>
                    <div className="bg-muted/20 border border-border rounded-2xl p-5 hover:border-primary/20 transition-colors group/stat">
                      <div className="flex items-center gap-2 text-muted-foreground/60 text-[10px] font-black uppercase tracking-[0.4em] mb-3"><Search size={14} className="group-hover/stat:text-primary transition-colors" /> Search Appearances</div>
                      <div className="text-foreground font-display font-black text-[28px] tracking-tight"><AnimatedCounter from={0} to={3421} /></div>
                      <div className="text-success text-[10px] font-black uppercase tracking-[0.1em] mt-2 flex items-center gap-1"><TrendingUp size={12} /> +5% this week</div>
                    </div>
                    <div className="bg-muted/20 border border-border rounded-2xl p-5 hover:border-primary/20 transition-colors group/stat">
                      <div className="flex items-center gap-2 text-muted-foreground/60 text-[10px] font-black uppercase tracking-[0.4em] mb-3"><Users size={14} className="group-hover/stat:text-primary transition-colors" /> Unique Visitors</div>
                      <div className="text-foreground font-display font-black text-[28px] tracking-tight"><AnimatedCounter from={0} to={8902} /></div>
                      <div className="text-success text-[10px] font-black uppercase tracking-[0.1em] mt-2 flex items-center gap-1"><TrendingUp size={12} /> +18% this week</div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* HERO CARD (With 3D Tilt) */}
            <TiltCard>
              <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-2xl flex flex-col relative transition-colors duration-500 hover:border-border">
                <div className="h-[220px] w-full bg-cover bg-center relative" style={{ backgroundImage: "url('/assets/banner.png')" }}>
                  <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-25 mix-blend-overlay"></div>

                  {/* Change Cover / Change Logo button in banner */}
                  <div className="absolute bottom-4 left-4 z-10">
                    <button
                      onClick={() => avatarInputRef.current?.click()}
                      className="flex items-center gap-2 bg-background/50 hover:bg-background/70 shadow-xl shadow-black/20"
                    >
                      <Camera size={14} />
                      Change Logo
                    </button>
                  </div>

                  <div className="absolute top-4 right-4 z-10">
                    {isEditing ? (
                      <Button onClick={handleSave} disabled={isSaving} className="bg-success hover:bg-success/90 text-success-foreground gap-2 font-bold rounded-full px-5 shadow-lg shadow-success/20 h-9 transition-all disabled:opacity-60 flex items-center">
                        {isSaving ? <><span className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />Saving...</> : <><Save size={15} /> Save Changes</>}
                      </Button>
                    ) : (
                      <Button onClick={() => setIsEditing(true)} className="bg-background/40 hover:bg-background/60 backdrop-blur-md border border-border text-foreground gap-2 font-bold rounded-full px-5 h-9 transition-all"><Edit2 size={14} /> Edit profile</Button>
                    )}
                  </div>
                </div>

                <div className="px-8 pb-6 relative z-10">
                  {/* Logo upload area — always shows badge, opens crop modal */}
                  <div
                    className="relative -mt-[72px] mb-5 cursor-pointer w-[144px] h-[144px] group"
                    onClick={() => avatarInputRef.current?.click()}
                    title="Click to upload company logo"
                  >
                    <div className="w-[144px] h-[144px] rounded-3xl bg-card border-[6px] border-card flex items-center justify-center shadow-xl overflow-hidden relative transition-transform duration-300 group-hover:scale-105">
                      {avatarUrl ? <img src={avatarUrl} alt="Company Logo" className="w-full h-full object-cover" /> : <Building2 size={48} className="text-foreground/20" />}
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        <Camera className="text-foreground h-8 w-8" />
                      </div>
                    </div>
                    {/* Always-visible upload badge */}
                    <div className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-primary border-2 border-card flex items-center justify-center shadow-lg shadow-violet-600/40 group-hover:bg-primary/90 transition-colors">
                      <Camera size={15} className="text-foreground" />
                    </div>
                    <input type="file" ref={avatarInputRef} onChange={handleAvatarChange} accept="image/*" className="hidden" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <h1 className="text-[28px] font-display font-black text-foreground tracking-tight flex items-center gap-2 uppercase">
                      {companyName}
                    </h1>

                    {isEditing ? (
                      <div className="flex flex-col gap-3 max-w-md mt-2">
                        <input type="text" value={profileData.industry} onChange={e => setProfileData({ ...profileData, industry: e.target.value })} className="bg-muted/20 border border-border rounded-xl px-4 py-2.5 text-[14px] text-foreground outline-none focus:border-primary transition-colors" placeholder="Industry" />
                        <input type="text" value={profileData.location} onChange={e => setProfileData({ ...profileData, location: e.target.value })} className="bg-muted/20 border border-border rounded-xl px-4 py-2.5 text-[14px] text-foreground outline-none focus:border-primary transition-colors" placeholder="Location" />
                      </div>
                    ) : (
                      <>
                        <p className="text-[15px] font-medium text-muted-foreground">
                          {profileData.industry} <span className="mx-1.5 opacity-40">•</span> {profileData.location} <span className="mx-1.5 opacity-40">•</span> {profileData.followers}
                        </p>
                        <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] flex items-center gap-2 mt-2">
                          <Users size={14} className="text-primary" /> {profileData.connectionsText}
                        </p>
                      </>
                    )}
                  </div>

                  {!isEditing && (
                    <div className="flex gap-3 mt-6">
                      <Button
                        onClick={() => setIsFollowing(!isFollowing)}
                        className={`${isFollowing ? 'bg-secondary' : 'bg-primary'} hover:opacity-90 text-foreground font-black uppercase tracking-[0.2em] rounded-xl px-7 h-11 shadow-lg transition-all active:scale-95`}
                      >
                        {isFollowing ? <><CheckCircle size={18} className="mr-1.5" /> Following</> : <><Plus size={18} className="mr-1.5" /> Follow</>}
                      </Button>
                      <Button
                        onClick={() => window.open("https://www.orange.eg/en/", '_blank')}
                        variant="outline"
                        className="bg-card hover:bg-muted/40 text-foreground border border-border font-black uppercase tracking-[0.2em] rounded-xl px-7 h-11 transition-all active:scale-95"
                      >
                        Learn more <ExternalLink size={15} className="ml-2 opacity-50" />
                      </Button>
                    </div>
                  )}
                </div>

                <div className="flex overflow-x-auto border-t border-border px-4 hide-scrollbar">
                  {TABS.map((tab) => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-5 py-4 text-[10px] font-black uppercase tracking-[0.4em] border-b-[3px] transition-all whitespace-nowrap ${activeTab === tab ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/10'}`}>
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
            </TiltCard>

            {/* ── TAB CONTENT ── */}
            <AnimatePresence mode="wait">

              {/* HOME TAB */}
              {activeTab === 'Home' && (
                <motion.div key="home" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-6 flex gap-4 shadow-xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
                    {/* Avatar — clicking opens logo upload crop modal */}
                    <button
                      onClick={() => avatarInputRef.current?.click()}
                      title="Click to upload your company logo"
                      className="w-12 h-12 rounded-full bg-primary/20 flex-shrink-0 relative z-10 overflow-hidden border-2 border-transparent hover:border-violet-500 transition-all group/avatar focus:outline-none"
                    >
                      {avatarUrl
                        ? <img src={avatarUrl} alt="Logo" className="w-full h-full object-cover" />
                        : <span className="w-full h-full flex items-center justify-center font-bold text-foreground text-[18px]">{companyName.charAt(0)}</span>
                      }
                      <span className="absolute inset-0 bg-black/60 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center">
                        <Camera size={14} className="text-foreground" />
                      </span>
                    </button>
                    <button onClick={() => setPostModalOpen(true)} className="flex-1 bg-muted/20 hover:bg-muted/50 transition-colors border border-border rounded-full px-6 text-left text-[14px] text-foreground/50 font-medium cursor-text relative z-10">
                      Start a post...
                    </button>
                  </motion.div>
                  <motion.div variants={staggerItem}>
                    <TiltCard>
                      <div className="bg-card border border-border rounded-3xl p-8 shadow-xl">
                        <h2 className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-6 flex items-center gap-3"><Mail className="text-primary" size={20} /> Featured Newsletter</h2>
                        <div className="border border-border rounded-2xl p-5 bg-muted/30 transition-all hover:border-primary/20 cursor-pointer hover:bg-muted/20">
                          <h3 className="font-display font-black text-foreground text-[16px] uppercase tracking-tight">The Monthly Tech-In</h3>
                          <p className="text-[10px] font-black uppercase tracking-[0.1em] text-muted-foreground/60 mt-1">Published monthly • <AnimatedCounter from={0} to={10658} /> subscribers</p>
                          <p className="text-[14px] text-muted-foreground mt-3 mb-5 leading-relaxed font-medium">Your monthly source of "byte-sized" updates on innovations and global tech advancements.</p>
                          <Button
                            onClick={() => setIsSubscribed(!isSubscribed)}
                            className={`${isSubscribed ? 'bg-success/20 text-success border-success/30' : 'bg-primary/10 hover:bg-primary/20 text-primary border-primary/20'} border font-black uppercase tracking-[0.2em] rounded-xl px-6 h-9 text-[11px] transition-colors`}
                          >
                            {isSubscribed ? 'Subscribed' : 'Subscribe'}
                          </Button>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                  {postsLoading ? (
                    <div className="bg-card border border-border rounded-3xl p-8 shadow-xl flex items-center justify-center py-16">
                      <Loader2 className="animate-spin text-primary" size={32} />
                    </div>
                  ) : posts.length > 0 ? (
                    <motion.div variants={staggerItem} className="bg-card border border-border rounded-3xl p-8 shadow-xl">
                      <div className="flex items-center gap-4 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-muted/20 flex items-center justify-center font-bold text-foreground border border-border overflow-hidden">
                          {avatarUrl ? <img src={avatarUrl} alt="Logo" className="w-full h-full object-cover" /> : companyName.charAt(0)}
                        </div>
                        <div>
                          <p className="font-display font-black text-foreground text-[15px] uppercase tracking-tight">{companyName}</p>
                          <p className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.4em] mt-1">{formatJobDate(posts[0].createdAt)}</p>
                        </div>
                      </div>
                      <p className="text-[14.5px] text-foreground/80 leading-relaxed mb-5 whitespace-pre-wrap">
                        {posts[0].text}
                      </p>
                      
                      {/* Render Attachments for recent post */}
                      {posts[0].attachments && posts[0].attachments.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {posts[0].attachments.map((att: any, idx: number) => (
                            <div key={idx} className="rounded-xl overflow-hidden border border-border bg-black/20 group/att relative">
                              {att.type === 'image' ? (
                                <img src={resolveUploadUrl(att.url) || ''} alt={att.name} className="w-full h-64 object-cover hover:scale-105 transition-transform duration-500" />
                              ) : att.type === 'video' ? (
                                <video src={resolveUploadUrl(att.url) || ''} controls className="w-full h-64 object-cover" />
                              ) : (
                                <a href={resolveUploadUrl(att.url) || ''} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 hover:bg-primary/10 transition-colors">
                                  <FileText className="text-primary" size={24} />
                                  <div className="flex-1 truncate">
                                    <p className="text-[13px] font-bold text-foreground truncate">{att.name || 'Document'}</p>
                                    <p className="text-[11px] text-foreground/40 uppercase tracking-widest font-black">View Document</p>
                                  </div>
                                </a>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ) : (
                    <motion.div variants={staggerItem} className="bg-card border border-border rounded-3xl p-8 shadow-xl">
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <div className="w-16 h-16 rounded-full bg-muted/20 border border-border flex items-center justify-center mb-4 text-foreground/20">
                          <Edit2 size={28} />
                        </div>
                        <p className="text-foreground/50 font-medium text-[15px]">No recent posts</p>
                        <p className="text-foreground/30 text-[13px] mt-1">Start a post to share updates with your audience.</p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}

              {/* ABOUT TAB */}
              {activeTab === 'About' && (
                <motion.div key="about" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-3xl p-8 shadow-xl">
                    <h2 className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-6">Overview</h2>
                    {isEditing ? (
                      <textarea value={profileData.overview} onChange={e => setProfileData({ ...profileData, overview: e.target.value })} className="w-full h-48 bg-muted/20 border border-border rounded-xl p-5 text-[14.5px] text-foreground outline-none focus:border-primary resize-none leading-relaxed mb-8 transition-colors" />
                    ) : (
                      <p className="text-[14.5px] text-foreground/80 leading-[1.7] whitespace-pre-wrap mb-8 font-medium">{profileData.overview}</p>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-6 bg-muted/30 p-8 rounded-3xl border border-border">
                      <DetailField isEditing={isEditing} label="Website" value={profileData.website} link onChange={v => setProfileData({ ...profileData, website: v })} />
                      <DetailField isEditing={isEditing} label="Industry" value={profileData.industry} onChange={v => setProfileData({ ...profileData, industry: v })} />
                      <DetailField isEditing={isEditing} label="Company size" value={profileData.companySize} onChange={v => setProfileData({ ...profileData, companySize: v })} subtext="229,691 associated members" />
                      <DetailField isEditing={isEditing} label="Headquarters" value={profileData.headquarters} onChange={v => setProfileData({ ...profileData, headquarters: v })} />
                      <div className="md:col-span-2">
                        {isEditing ? (
                          <DetailField isEditing={isEditing} label="Specialties" value={profileData.specialties} onChange={v => setProfileData({ ...profileData, specialties: v })} />
                        ) : (
                          <div className="space-y-3">
                            <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">Specialties</p>
                            <div className="flex flex-wrap gap-2">
                              {profileData.specialties.split(',').filter(s => s.trim()).map(s => s.trim()).map(spec => (
                                <span key={spec} className="px-3 py-1.5 rounded-full border border-primary/20 bg-violet-500/10 text-primary/70 text-[13px] font-bold shadow-[0_0_15px_rgba(139,92,246,0.15)] hover:bg-primary/10 transition-colors cursor-default">
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>

                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <h2 className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mb-6">Commitments</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {profileData.commitments.length > 0 ? (
                        profileData.commitments.map((c, i) => {
                          const IconComp = { Leaf, Heart, Users, Briefcase, Smile, Globe }[c.iconName] || Briefcase;
                          return <CommitmentCard key={i} icon={<IconComp className="text-primary" />} title={c.title} desc={c.description} />;
                        })
                      ) : (
                        <p className="text-foreground/30 text-[14px] font-medium py-4">No commitments added yet.</p>
                      )}
                    </div>
                  </motion.div>

                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-[20px] font-extrabold text-foreground flex items-center gap-2"><Map className="text-primary" size={24} /> Locations</h2>
                      <Button onClick={() => setLocationModalOpen(true)} className="bg-primary hover:bg-primary/90 text-foreground font-bold rounded-full h-9 px-4 text-[13px] transition-all shadow-lg shadow-primary/20"><Plus size={16} className="mr-1.5" /> Add Location</Button>
                    </div>
                    <p className="text-[14.5px] text-foreground/50 mb-6 font-medium">Primary locations and regional offices</p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                      {profileData.locations.length > 0 ? (
                        profileData.locations.map((loc, i) => (
                          <LocationCard key={i} title={loc.title} address={loc.address} mapQuery={loc.mapQuery} />
                        ))
                      ) : (
                        <LocationCard title="Primary Headquarters" address={profileData.headquarters || "Not set"} mapQuery={profileData.headquarters || ""} />
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* JOBS TAB */}
              {activeTab === 'Jobs' && (
                <motion.div key="jobs" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-8">
                      <div>
                        <h2 className="text-[20px] font-extrabold text-foreground flex items-center gap-2"><Briefcase className="text-primary" size={22} /> Posted Jobs</h2>
                        <p className="text-[14px] text-foreground/50 mt-1.5 font-medium">{jobs.length} open {jobs.length === 1 ? 'role' : 'roles'}</p>
                      </div>
                      <Button onClick={() => setJobModalOpen(true)} className="bg-primary hover:bg-primary/90 text-foreground font-bold rounded-full h-9 px-4 text-[13px] transition-all shadow-lg shadow-primary/20"><Plus size={16} className="mr-1.5" /> Post a Job</Button>
                    </div>

                    {jobsLoading ? (
                      <div className="flex items-center justify-center py-16">
                        <span className="w-8 h-8 border-2 border-primary/20 border-t-violet-500 rounded-full animate-spin" />
                      </div>
                    ) : jobs.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 rounded-full bg-muted/20 border border-border flex items-center justify-center mb-4">
                          <Briefcase className="text-foreground/20" size={28} />
                        </div>
                        <p className="text-foreground/50 font-medium text-[15px]">No jobs posted yet.</p>
                        <p className="text-foreground/30 text-[13px] mt-1">Click "Post a Job" to create your first listing.</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        {jobs.map((job: any) => (
                          <JobCard key={job._id} title={job.title} location={job.tags?.[0] || 'Remote'} type={job.tags?.[1] || 'Full-time'} date={formatJobDate(job.createdAt)} />
                        ))}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}

              {/* LIFE TAB (CULTURE) */}
              {activeTab === 'Life' && (
                <motion.div key="life" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-[20px] font-extrabold text-foreground flex items-center gap-2"><Smile className="text-primary" size={22} /> Life at {companyName}</h2>
                      <Button onClick={() => setGalleryModalOpen(true)} className="bg-primary hover:bg-primary/90 text-foreground font-bold rounded-full h-9 px-4 text-[13px] transition-all shadow-lg shadow-primary/20"><Plus size={16} className="mr-1.5" /> Upload Photo</Button>
                    </div>

                    {galleryLoading ? (
                      <div className="flex items-center justify-center py-16">
                        <Loader2 className="animate-spin text-primary" size={32} />
                      </div>
                    ) : gallery.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-border rounded-3xl mb-8 bg-muted/5">
                        <div className="w-16 h-16 rounded-full bg-muted/20 border border-border flex items-center justify-center mb-4">
                          <ImageIcon className="text-foreground/20" size={28} />
                        </div>
                        <p className="text-foreground/50 font-medium text-[15px]">No photos in the gallery yet.</p>
                        <p className="text-foreground/30 text-[13px] mt-1">Share the culture and life at your company.</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-8">
                        {gallery.map((img, idx) => (
                          <div 
                            key={img._id} 
                            className={`${idx === 0 ? 'col-span-2 row-span-2 h-[300px]' : 'h-[144px]'} bg-muted/20 rounded-xl flex items-center justify-center border border-border relative overflow-hidden group cursor-pointer`}
                          >
                            <img 
                              src={resolveUploadUrl(img.imageUrl) || ''} 
                              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-110 group-hover:opacity-100 transition-all duration-700" 
                              alt={img.title} 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 relative z-10">
                              <div>
                                <div className="bg-black/60 backdrop-blur-md px-2 py-1 rounded text-[10px] font-bold text-foreground border border-border/50 mb-1 w-fit">{img.category}</div>
                                <div className="text-[12px] font-bold text-foreground">{img.title}</div>
                              </div>
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleDeleteGallery(img._id); }}
                                className="w-8 h-8 rounded-full bg-red-500/20 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all border border-red-500/30"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Testimonials */}
                    {profileData.testimonials.length > 0 ? (
                      profileData.testimonials.map((t, i) => (
                        <TiltCard key={i}>
                          <div className="bg-muted/30 border border-border rounded-2xl p-6 relative overflow-hidden group cursor-default mb-4">
                            <div className="absolute -inset-2 bg-primary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <Quote className="absolute top-4 right-4 text-foreground/5 group-hover:text-primary/50 transition-colors duration-500" size={64} />
                            <p className="text-[15px] text-foreground/80 leading-relaxed font-medium mb-5 relative z-10">"{t.quote}"</p>
                            <div className="flex items-center gap-3 relative z-10">
                              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-foreground font-bold shadow-[0_0_15px_rgba(var(--primary-rgb),0.5)] overflow-hidden">
                                {t.authorAvatar ? <img src={t.authorAvatar} alt={t.authorName} className="w-full h-full object-cover" /> : t.authorName.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-foreground text-[14px]">{t.authorName}</p>
                                <p className="text-[12px] text-foreground/50">{t.authorTitle}</p>
                              </div>
                            </div>
                          </div>
                        </TiltCard>
                      ))
                    ) : (
                      <p className="text-foreground/30 text-[14px] font-medium py-4">No testimonials added yet.</p>
                    )}
                  </motion.div>
                </motion.div>
              )}

              {/* PEOPLE TAB (ANALYTICS) */}
              {activeTab === 'People' && (
                <motion.div key="people" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <h2 className="text-[20px] font-extrabold text-foreground mb-2 flex items-center gap-2"><Users className="text-primary" size={22} /> People Insights</h2>
                    <p className="text-[14.5px] text-foreground/50 mb-8 font-medium">Based on <AnimatedCounter from={0} to={228000} />+ employees globally.</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      {/* Chart 1 */}
                      <div>
                        <h3 className="font-bold text-foreground text-[15px] mb-5 flex items-center gap-2"><GraduationCap size={16} className="text-foreground/40" /> Where they studied</h3>
                        <div className="space-y-4">
                          <BarChartRow label="University of Washington" count="4,521" percentage={85} />
                          <BarChartRow label="Cairo University" count="2,105" percentage={60} />
                          <BarChartRow label="Georgia Institute of Tech" count="1,892" percentage={45} />
                          <BarChartRow label="Stanford University" count="1,420" percentage={35} />
                          <BarChartRow label="MIT" count="1,150" percentage={25} />
                        </div>
                      </div>

                      {/* Chart 2 */}
                      <div>
                        <h3 className="font-bold text-foreground text-[15px] mb-5 flex items-center gap-2"><Briefcase size={16} className="text-foreground/40" /> What they do</h3>
                        <div className="space-y-4">
                          <BarChartRow label="Engineering" count="85,120" percentage={95} color="bg-primary" />
                          <BarChartRow label="Information Technology" count="32,450" percentage={55} color="bg-primary" />
                          <BarChartRow label="Sales" count="28,900" percentage={45} color="bg-primary" />
                          <BarChartRow label="Business Development" count="15,200" percentage={25} color="bg-primary" />
                          <BarChartRow label="Design" count="8,500" percentage={15} color="bg-primary" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* EVENTS TAB */}
              {activeTab === 'Events' && (
                <motion.div key="events" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-[20px] font-extrabold text-foreground flex items-center gap-2"><Calendar className="text-primary" size={22} /> Events</h2>
                      <Button onClick={() => setEventModalOpen(true)} className="bg-primary hover:bg-primary/90 text-foreground font-bold rounded-full h-9 px-4 text-[13px] transition-all shadow-lg shadow-primary/20"><Plus size={16} className="mr-1.5" /> Create Event</Button>
                    </div>
                    {eventsLoading ? (
                      <div className="flex items-center justify-center py-16">
                        <span className="w-8 h-8 border-2 border-primary/20 border-t-violet-500 rounded-full animate-spin" />
                      </div>
                    ) : events.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 rounded-full bg-muted/20 border border-border flex items-center justify-center mb-4">
                          <Calendar className="text-foreground/20" size={28} />
                        </div>
                        <p className="text-foreground/50 font-medium text-[15px]">No events yet.</p>
                        <p className="text-foreground/30 text-[13px] mt-1">Click "Create Event" to schedule your first event.</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-4">
                        {events.map((ev: any) => (
                          <EventCard key={ev._id} date={`${ev.date}${ev.time ? ', ' + ev.time : ''}`} title={ev.title} attendees={ev.location || (ev.isLive ? 'Live Event' : '')} live={ev.isLive} />
                        ))}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}

              {/* NEWSLETTER TAB */}
              {activeTab === 'Newsletter' && (
                <motion.div key="newsletter" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-[20px] font-extrabold text-foreground flex items-center gap-2"><Mail className="text-primary" size={22} /> Company Newsletters</h2>
                      <Button onClick={() => setLetterModalOpen(true)} className="bg-primary hover:bg-primary/90 text-foreground font-bold rounded-full h-9 px-4 text-[13px] transition-all shadow-lg shadow-primary/20"><Plus size={16} className="mr-1.5" /> New Letter</Button>
                    </div>
                    <TiltCard>
                      <div className="border border-border rounded-[20px] p-8 bg-muted/30 flex flex-col md:flex-row gap-8 items-start hover:border-border transition-colors cursor-pointer group">
                        <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-900 flex items-center justify-center flex-shrink-0 shadow-[0_0_30px_rgba(139,92,246,0.3)] relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
                          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                          <Mail size={40} className="text-foreground" />
                        </div>
                        <div className="flex-1 relative z-10">
                          <h3 className="font-extrabold text-foreground text-[22px] tracking-tight group-hover:text-primary/70 transition-colors">The Monthly Tech-In</h3>
                          <p className="text-[14px] text-foreground/50 mt-1.5 font-medium">Published monthly • <AnimatedCounter from={0} to={10658127} /> subscribers</p>
                          <p className="text-[15px] text-foreground/80 mt-4 mb-6 leading-relaxed max-w-3xl">
                            Your monthly source of "byte-sized" updates on Orange innovations and global tech advancements. Explore the questions shaping AI’s future through a new video series and stories from around the globe.
                          </p>
                          <Button
                            onClick={() => setIsSubscribed(!isSubscribed)}
                            className={`${isSubscribed ? 'bg-success/20 text-success' : 'bg-secondary hover:bg-primary'} text-foreground font-bold rounded-full px-8 h-10 transition-colors`}
                          >
                            {isSubscribed ? 'Subscribed' : 'Subscribe'}
                          </Button>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                </motion.div>
              )}

              {/* POSTS TAB */}
              {activeTab === 'Posts' && (
                <motion.div key="posts" variants={staggerContainer} initial="hidden" animate="show" exit="exit" className="space-y-5">
                  <motion.div variants={staggerItem} className="bg-card border border-border rounded-[20px] p-8 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                      <h2 className="text-[20px] font-extrabold text-foreground flex items-center gap-2"><Edit2 className="text-primary" size={22} /> Posts</h2>
                      <Button onClick={() => setPostModalOpen(true)} className="bg-primary hover:bg-primary/90 text-foreground font-bold rounded-full h-9 px-4 text-[13px] transition-all shadow-lg shadow-primary/20"><Plus size={16} className="mr-1.5" /> Create Post</Button>
                    </div>
                    {postsLoading ? (
                      <div className="flex items-center justify-center py-16">
                        <span className="w-8 h-8 border-2 border-primary/20 border-t-violet-500 rounded-full animate-spin" />
                      </div>
                    ) : posts.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div className="w-16 h-16 rounded-full bg-muted/20 border border-border flex items-center justify-center mb-4">
                          <Edit2 className="text-foreground/20" size={28} />
                        </div>
                        <p className="text-foreground/50 font-medium text-[15px]">No posts yet.</p>
                        <p className="text-foreground/30 text-[13px] mt-1">Click "Create Post" to share your first update.</p>
                      </div>
                    ) : (
                      <div className="flex flex-col gap-5">
                        {posts.map((post: any) => (
                          <div key={post._id} className="bg-muted/30 border border-border rounded-2xl p-6 hover:border-border transition-colors">
                            <div className="flex items-center gap-3 mb-4">
                              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-foreground overflow-hidden flex-shrink-0">
                                {avatarUrl ? <img src={avatarUrl} alt="Logo" className="w-full h-full object-cover" /> : companyName.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-foreground text-[14px]">{companyName}</p>
                                <p className="text-[12px] text-foreground/40">{formatJobDate(post.createdAt)}</p>
                              </div>
                            </div>
                            <p className="text-[14.5px] text-foreground/80 leading-relaxed whitespace-pre-wrap">{post.text}</p>
                            
                            {/* Render Attachments */}
                            {post.attachments && post.attachments.length > 0 && (
                              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {post.attachments.map((att: any, idx: number) => (
                                  <div key={idx} className="rounded-xl overflow-hidden border border-border bg-black/20 group/att relative">
                                    {att.type === 'image' ? (
                                      <img src={resolveUploadUrl(att.url) || ''} alt={att.name} className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" />
                                    ) : att.type === 'video' ? (
                                      <video src={resolveUploadUrl(att.url) || ''} controls className="w-full h-48 object-cover" />
                                    ) : (
                                      <a href={resolveUploadUrl(att.url) || ''} target="_blank" rel="noreferrer" className="flex items-center gap-3 p-4 hover:bg-primary/10 transition-colors">
                                        <FileText className="text-primary" size={24} />
                                        <div className="flex-1 truncate">
                                          <p className="text-[13px] font-bold text-foreground truncate">{att.name || 'Document'}</p>
                                          <p className="text-[11px] text-foreground/40 uppercase tracking-widest font-black">View Document</p>
                                        </div>
                                      </a>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              )}

        {/* Gallery Upload Modal */}
        <AnimatePresence>
          {galleryModalOpen && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="bg-card border border-border w-full max-w-md rounded-3xl p-8 shadow-2xl relative">
                <button onClick={() => setGalleryModalOpen(false)} className="absolute top-6 right-6 text-foreground/40 hover:text-foreground transition-colors"><X size={20} /></button>
                <h2 className="text-[20px] font-black text-foreground mb-6 uppercase tracking-tight">Add Gallery Photo</h2>
                <div className="space-y-5">
                  <div className="border-2 border-dashed border-border rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-primary/50 transition-colors cursor-pointer relative overflow-hidden group">
                    <input 
                      type="file" 
                      accept="image/*" 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                      onChange={(e) => setGalleryFile(e.target.files?.[0] || null)}
                    />
                    {galleryFile ? (
                      <div className="flex flex-col items-center">
                        <ImageIcon size={32} className="text-primary mb-2" />
                        <span className="text-[12px] font-bold text-foreground truncate max-w-[200px]">{galleryFile.name}</span>
                      </div>
                    ) : (
                      <>
                        <ImageIcon size={32} className="text-foreground/20 group-hover:text-primary transition-colors" />
                        <span className="text-[12px] font-bold text-foreground/40 uppercase tracking-widest">Select Image</span>
                      </>
                    )}
                  </div>
                  <div>
                    <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Title</label>
                    <input value={galleryForm.title} onChange={e => setGalleryForm({ ...galleryForm, title: e.target.value })} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary" placeholder="Event title..." />
                  </div>
                  <div>
                    <label className="text-[12px] font-bold text-foreground/60 uppercase tracking-wider mb-2 block">Category</label>
                    <select value={galleryForm.category} onChange={e => setGalleryForm({ ...galleryForm, category: e.target.value })} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14px] text-foreground outline-none focus:border-primary appearance-none">
                      <option>Hackathon</option>
                      <option>Team Event</option>
                      <option>Office Life</option>
                      <option>Culture</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <Button onClick={handleSubmitGallery} disabled={isSubmittingGallery} className="w-full bg-primary hover:bg-primary/90 text-foreground font-black uppercase tracking-[0.2em] h-12 rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-95">
                    {isSubmittingGallery ? <Loader2 className="animate-spin" /> : 'Upload Photo'}
                  </Button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

            </AnimatePresence>

          </div>

          {/* ── RIGHT COLUMN (Sidebar) ── */}
          <div className="flex flex-col gap-5">

            <div className="bg-card border border-border rounded-3xl p-6 shadow-xl">
              <div className="flex items-center gap-4 mb-5 border-b border-border pb-5">
                <div className="w-14 h-14 rounded-2xl bg-muted/20 border border-border flex items-center justify-center flex-shrink-0 shadow-inner">
                  <Building2 className="text-muted-foreground/30" size={24} />
                </div>
                <div>
                  <h3 className="font-display font-black text-foreground text-[16px] leading-tight mb-1 uppercase tracking-tight">{companyName} Page</h3>
                  <p className="text-[10px] font-black text-success uppercase tracking-[0.4em] flex items-center gap-1.5 mt-2">
                    <CheckCircle size={14} className="text-success" /> Verified page
                  </p>
                </div>
              </div>
              <button onClick={() => setActiveTab('Jobs')} className="w-full text-[10px] font-black text-foreground hover:text-primary transition-all flex items-center justify-between group bg-muted/20 border border-border rounded-xl p-4 uppercase tracking-[0.2em]">
                Interested in working here?
                <ArrowUpRight size={18} className="text-muted-foreground/40 group-hover:text-primary transition-colors" />
              </button>
            </div>

            <div className="bg-card border border-border rounded-3xl p-6 shadow-xl">
              <h3 className="font-display font-black text-foreground text-[16px] mb-4 flex items-center gap-2 uppercase tracking-tight"><Smile size={20} className="text-primary" /> Hybrid workplace</h3>
              <p className="text-[14px] text-muted-foreground leading-relaxed mb-6 font-medium">
                We value and support flexibility as part of our hybrid workplace where every employee can do their best work by working the way they work best.
              </p>
              <div className="bg-muted/20 rounded-xl p-4 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 border border-border flex items-center justify-between shadow-inner">
                Typical time on-site
                <span className="bg-success/10 text-success border border-success/20 px-3 py-1 rounded text-[9px] font-black">Flexible</span>
              </div>
              <div className="mt-8 space-y-4">
                <h4 className="text-[10px] uppercase tracking-[0.4em] font-black text-muted-foreground/40">Featured benefits</h4>
                <ul className="text-[14px] font-medium text-muted-foreground space-y-4">
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"></div> Flexible Working Hours</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"></div> Flexible Working Location</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]"></div> Remote Working Options</li>
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}

// ─── Reusable Components ───

function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="w-full relative z-10"
    >
      {children}
    </motion.div>
  );
}

function AnimatedCounter({ from, to }: { from: number; to: number }) {
  const nodeRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = nodeRef.current;
    if (node) {
      const controls = animate(from, to, {
        duration: 1.5,
        ease: "easeOut",
        onUpdate(value) {
          node.textContent = Math.round(value).toLocaleString();
        },
      });
      return () => controls.stop();
    }
  }, [from, to]);
  return <span ref={nodeRef}>{from}</span>;
}

function ModalWrapper({ children, onClose, title, icon }: { children: React.ReactNode, onClose: () => void, title: string, icon: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
      <motion.div initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} transition={{ type: "spring", damping: 25, stiffness: 300 }} className="relative w-full max-w-xl overflow-hidden rounded-3xl bg-card border border-border shadow-2xl flex flex-col">
        <div className="flex items-center justify-between border-b border-border bg-muted/30 px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-inner">
              {icon}
            </div>
            <h3 className="text-[16px] font-display font-black text-foreground tracking-tight uppercase">{title}</h3>
          </div>
          <button onClick={onClose} className="rounded-full p-2 text-muted-foreground/50 hover:bg-white/10 hover:text-foreground transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>
  );
}

function DetailField({ label, value, isEditing, onChange, link, subtext }: { label: string; value: string; isEditing: boolean; onChange: (v: string) => void, link?: boolean, subtext?: string }) {
  return (
    <div className="space-y-2">
      <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">{label}</p>
      {isEditing ? (
        <input type="text" value={value} onChange={e => onChange(e.target.value)} className="w-full bg-muted/20 border border-border rounded-xl px-4 py-3 text-[14.5px] text-foreground outline-none focus:border-primary transition-colors" />
      ) : (
        <>
          {link ? (
            <a href={value} className="text-[15px] font-bold text-primary hover:text-primary/70 transition-colors block break-all" target="_blank" rel="noreferrer">{value}</a>
          ) : (
            <p className="text-[15px] font-medium text-foreground/90">{value}</p>
          )}
        </>
      )}
      {subtext && !isEditing && <p className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.1em] mt-2">{subtext}</p>}
    </div>
  );
}

function CommitmentCard({ icon, title, desc }: { icon: React.ReactNode; title: string, desc: string }) {
  return (
    <div className="bg-muted/30 border border-border rounded-3xl p-8 hover:border-primary/20 hover:bg-muted/20 transition-all flex flex-col gap-5 cursor-pointer group shadow-sm">
      <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center border border-border group-hover:scale-105 transition-transform shadow-inner">
        {icon}
      </div>
      <div>
        <h3 className="font-display font-black text-[16px] text-foreground mb-2 uppercase tracking-tight">{title}</h3>
        <p className="text-[14px] text-muted-foreground leading-relaxed line-clamp-2 font-medium">{desc}</p>
      </div>
      <button className="text-primary hover:text-primary/70 text-[14px] font-bold flex items-center gap-1 mt-auto w-fit transition-colors">
        See more
      </button>
    </div>
  );
}

function EventCard({ date, title, attendees, live }: { date: string, title: string, attendees: string, live?: boolean }) {
  return (
    <div className="bg-muted/30 border border-border rounded-3xl p-6 flex flex-col sm:flex-row gap-6 hover:bg-muted/20 hover:border-primary/20 transition-all cursor-pointer group shadow-sm">
      <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border flex items-center justify-center flex-shrink-0 shadow-inner relative overflow-hidden group-hover:scale-105 transition-transform duration-500">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        <Calendar className="text-muted-foreground/30" size={32} />
      </div>
      <div className="flex flex-col justify-center flex-1">
        <p className="text-[10px] font-black text-primary mb-2 flex items-center gap-3 uppercase tracking-[0.4em]">
          {date} {live && <span className="px-2 py-1 rounded bg-rose-500/10 text-rose-500 text-[9px] uppercase tracking-[0.2em] font-black border border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.3)]">Live Video</span>}
        </p>
        <h3 className="text-[16px] font-display font-black text-foreground group-hover:text-primary transition-colors tracking-tight uppercase">{title}</h3>
        <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em] mt-3 flex items-center gap-2"><Users size={14} /> {attendees}</p>
      </div>
      <div className="flex items-center justify-center pr-2">
        <Button className="bg-secondary hover:bg-secondary/80 border border-border text-foreground font-bold rounded-full px-6 h-9 text-[13px] transition-all">View</Button>
      </div>
    </div>
  );
}

function LocationCard({ title, address, mapQuery }: { title: string, address: string, mapQuery: string }) {
  return (
    <div className="bg-muted/30 border border-border rounded-3xl overflow-hidden shadow-sm hover:border-primary/20 hover:bg-muted/20 transition-all group">
      <div className="h-40 w-full relative bg-muted/20">
        <iframe width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }} loading="lazy" allowFullScreen referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=12&ie=UTF8&iwloc=&output=embed`}></iframe>
        <div className="absolute inset-0 bg-transparent group-hover:pointer-events-none transition-all"></div>
      </div>
      <div className="p-6">
        <h4 className="text-foreground font-display font-black text-[15px] mb-3 uppercase tracking-tight">{title}</h4>
        <p className="text-[13px] text-muted-foreground flex items-start gap-2 font-medium leading-relaxed">
          <MapPin size={16} className="mt-0.5 text-primary shrink-0" />
          {address}
        </p>
      </div>
    </div>
  );
}

function JobCard({ title, location, type, date }: { title: string, location: string, type: string, date: string }) {
  return (
    <div className="bg-muted/30 border border-border rounded-3xl p-6 hover:bg-muted/20 hover:border-primary/20 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group shadow-sm cursor-pointer relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
      <div className="flex items-center gap-5 relative z-10">
        <div className="w-14 h-14 rounded-2xl bg-muted/20 border border-border flex items-center justify-center text-primary shadow-inner group-hover:scale-105 group-hover:shadow-[0_0_15px_var(--primary)] transition-all duration-300">
          <Briefcase size={24} />
        </div>
        <div>
          <h3 className="font-display font-black text-foreground text-[16px] group-hover:text-primary transition-colors mb-1 uppercase tracking-tight">{title}</h3>
          <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.4em]">{location} <span className="mx-1.5 opacity-40">•</span> {type}</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2 relative z-10">
        <span className="text-[12px] text-foreground/40 font-bold">{date}</span>
        <Button
          onClick={(e) => { e.stopPropagation(); alert('Applications management coming soon!'); }}
          className="bg-transparent hover:bg-primary hover:border-violet-600 border border-border text-foreground font-bold rounded-full px-5 h-8 text-[12px] transition-all opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0"
        >
          View
        </Button>
      </div>
    </div>
  );
}

function BarChartRow({ label, count, percentage, color = "bg-violet-500" }: { label: string, count: string, percentage: number, color?: string }) {
  return (
    <div>
      <div className="flex justify-between text-[13px] font-bold mb-1.5">
        <span className="text-foreground/80">{label}</span>
        <span className="text-foreground/40">{count}</span>
      </div>
      <div className="h-2 w-full bg-muted/30 rounded-full overflow-hidden border border-border">
        <motion.div initial={{ width: 0 }} whileInView={{ width: `${percentage}%` }} viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }} className={`h-full ${color} rounded-full shadow-[0_0_10px_currentColor]`}></motion.div>
      </div>
    </div>
  );
}
