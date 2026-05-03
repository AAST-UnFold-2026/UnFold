"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Settings, 
  User, 
  Lock, 
  Globe, 
  Linkedin, 
  Github, 
  ExternalLink, 
  ShieldCheck,
  Save,
  Loader2,
  Camera,
  CheckCircle2,
  AlertCircle
} from '@/lib/icons';
import { getProfile, updateProfile, uploadAvatar, updatePassword, resolveAvatarUrl } from "@/services/profile.services";
import { toast } from "sonner";
import { playClick, playTick } from "@/utils/audio";
import Image from "next/image";

type SettingsTab = "profile" | "social" | "security";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Form States
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    bio: "",
    title: "",
    location: "",
    phone: "",
    linkedin: "",
    github: "",
    website: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const data = await getProfile();
      setProfile(data);
      setFormData({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        bio: data.bio || "",
        title: data.title || "",
        location: data.location || "",
        phone: data.phone || "",
        linkedin: data.linkedin || "",
        github: data.github || "",
        website: data.website || "",
      });
      setAvatarPreview(resolveAvatarUrl(data.avatarUrl));
    } catch (error) {
      toast.error("Failed to load profile settings");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSaving(true);
      const { avatarUrl } = await uploadAvatar(file);
      setAvatarPreview(avatarUrl);
      toast.success("Avatar updated successfully");
      playClick();
    } catch (error: any) {
      toast.error(error.message || "Failed to upload avatar");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setSaving(true);
      playClick();
      await updateProfile(formData);
      toast.success("Profile updated successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }
    try {
      setSaving(true);
      playClick();
      await updatePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      toast.success("Password updated successfully");
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error: any) {
      toast.error(error.message || "Failed to update password");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-[1400px] px-6 py-12">
      {/* ── Header ── */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Settings size={14} className="animate-spin-slow" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">System / Core</span>
          </div>
          <h1 className="font-display text-4xl font-black tracking-tight text-foreground">
            Settings
          </h1>
          <p className="mt-2 text-muted-foreground font-medium">Manage your workspace configuration and identity.</p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-2xl bg-muted/20 border border-border/40 backdrop-blur-xl">
          {(["profile", "social", "security"] as SettingsTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); playTick(); }}
              className={`relative px-6 py-2.5 text-[10px] font-black uppercase tracking-[0.3em] transition-all duration-normal rounded-xl ${
                activeTab === tab ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {activeTab === tab && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary rounded-xl z-0 shadow-lg shadow-primary/20"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{tab}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ── Left Content (Forms) ── */}
        <div className="lg:col-span-8 space-y-8">
          <AnimatePresence mode="wait">
            {activeTab === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <form onSubmit={handleSaveProfile} className="space-y-6 rounded-2xl border border-border bg-card p-8 shadow-elevated">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-display text-xl font-black tracking-tight">Identity Details</h2>
                    <User className="text-muted-foreground/30" size={20} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">Professional Title</label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      placeholder="e.g. Full Stack Developer"
                      className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">Biography</label>
                    <textarea
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Tell the world about yourself..."
                      className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40 ml-1">Location</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">Phone Number</label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-primary/20"
                    >
                      {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                      Save Profile
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {activeTab === "social" && (
              <motion.div
                key="social"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <form onSubmit={handleSaveProfile} className="space-y-6 rounded-2xl border border-border bg-card p-8 shadow-elevated">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-display text-xl font-black tracking-tight">Social Presence</h2>
                    <Globe className="text-muted-foreground/30" size={20} />
                  </div>

                  <div className="space-y-4">
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                        <Linkedin size={18} />
                      </div>
                      <input
                        type="text"
                        name="linkedin"
                        value={formData.linkedin}
                        onChange={handleInputChange}
                        placeholder="LinkedIn Profile URL"
                        className="w-full rounded-2xl border border-border/40 bg-background/50 pl-12 pr-4 py-4 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                        <Github size={18} />
                      </div>
                      <input
                        type="text"
                        name="github"
                        value={formData.github}
                        onChange={handleInputChange}
                        placeholder="GitHub Username or Profile URL"
                        className="w-full rounded-2xl border border-border/40 bg-background/50 pl-12 pr-4 py-4 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors">
                        <ExternalLink size={18} />
                      </div>
                      <input
                        type="text"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        placeholder="Personal Portfolio or Website"
                        className="w-full rounded-2xl border border-border/40 bg-background/50 pl-12 pr-4 py-4 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-primary/20"
                    >
                      {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                      Update Socials
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {activeTab === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <form onSubmit={handleUpdatePassword} className="space-y-6 rounded-2xl border border-border bg-card p-8 shadow-elevated">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="font-display text-xl font-black tracking-tight">Security Access</h2>
                    <Lock className="text-muted-foreground/30" size={20} />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">Current Password</label>
                      <input
                        type="password"
                        name="currentPassword"
                        value={passwordData.currentPassword}
                        onChange={handlePasswordChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">New Password</label>
                        <input
                          type="password"
                          name="newPassword"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                          className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/60 ml-1">Confirm New Password</label>
                        <input
                          type="password"
                          name="confirmPassword"
                          value={passwordData.confirmPassword}
                          onChange={handlePasswordChange}
                          className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-primary/20"
                    >
                      {saving ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
                      Update Password
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Right Content (Avatar & Meta) ── */}
        <div className="lg:col-span-4 space-y-8">
          {/* Avatar Card */}
          <div className="rounded-2xl border border-border bg-card p-8 shadow-elevated text-center">
            <div className="relative mx-auto mb-6 h-32 w-32 group">
              <div className="h-full w-full overflow-hidden rounded-full border-4 border-background shadow-2xl">
                {avatarPreview ? (
                  <Image
                    src={avatarPreview}
                    alt="Avatar"
                    width={128}
                    height={128}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-primary/10 text-4xl font-black text-primary">
                    {formData.firstName[0]}{formData.lastName[0]}
                  </div>
                )}
              </div>
              
              <label className="absolute bottom-0 right-0 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border/40 bg-background/80 shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-background group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary/50">
                <Camera size={18} />
                <input type="file" className="hidden" accept="image/*" onChange={handleAvatarUpload} />
              </label>
            </div>

            <h3 className="text-lg font-bold tracking-tight">
              {formData.firstName} {formData.lastName}
            </h3>
            <p className="text-[10px] font-black text-muted-foreground/40 mt-1 uppercase tracking-[0.4em]">
              {profile?.email}
            </p>

            <div className="mt-8 flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-xl bg-muted/20 px-4 py-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Account Status</span>
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase">
                  <CheckCircle2 size={12} />
                  Verified
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-muted/20 px-4 py-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Member Since</span>
                <span className="text-[10px] font-bold text-foreground">2026</span>
              </div>
            </div>
          </div>

          {/* Quick Tip Card */}
          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary mb-4">
              <AlertCircle size={20} />
            </div>
            <h4 className="font-bold text-sm">Security Tip</h4>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Always use a strong, unique password for your UnFold account. Enable two-factor authentication for maximum protection.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
