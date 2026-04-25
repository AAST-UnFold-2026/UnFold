"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Settings, 
  Building2, 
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
  AlertCircle,
  Users,
  MapPin,
  Briefcase,
  Layers
} from "lucide-react";
import { getProfile, updateProfile, uploadAvatar, updatePassword, resolveAvatarUrl } from "@/services/profile.services";
import { toast } from "sonner";
import { playClick, playTick } from "@/utils/audio";
import Image from "next/image";

type SettingsTab = "identity" | "mission" | "security";

export default function CompanySettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("identity");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  // Form States
  const [formData, setFormData] = useState({
    firstName: "", // Represents contact person or company display name
    lastName: "",
    industry: "",
    companySize: "",
    headquarters: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    overview: "",
    specialties: "",
    bio: "",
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
        industry: data.industry || "",
        companySize: data.companySize || "",
        headquarters: data.headquarters || "",
        location: data.location || "",
        website: data.website || "",
        linkedin: data.linkedin || "",
        github: data.github || "",
        overview: data.overview || "",
        specialties: data.specialties || "",
        bio: data.bio || "",
      });
      setAvatarPreview(resolveAvatarUrl(data.avatarUrl));
    } catch (error) {
      toast.error("Failed to load company settings");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      toast.success("Company logo updated");
      playClick();
    } catch (error: any) {
      toast.error(error.message || "Failed to upload logo");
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
      toast.success("Settings updated successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to update settings");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    try {
      setSaving(true);
      playClick();
      await updatePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });
      toast.success("Password updated");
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
    <div className="relative mx-auto max-w-[1200px] px-6 py-12">
      {/* ── Header ── */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-primary">
            <Settings size={14} className="animate-spin-slow" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Organization / Portal</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-foreground uppercase">
            Management
          </h1>
          <p className="mt-2 text-muted-foreground">Configure your corporate identity and operational settings.</p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-2xl bg-muted/20 border border-border/40 backdrop-blur-xl">
          {(["identity", "mission", "security"] as SettingsTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); playTick(); }}
              className={`relative px-6 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 rounded-xl ${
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
            {activeTab === "identity" && (
              <motion.div
                key="identity"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <form onSubmit={handleSaveProfile} className="space-y-6 rounded-[32px] border border-border/40 bg-card/40 p-8 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold tracking-tight uppercase">Corporate Identity</h2>
                    <Building2 className="text-muted-foreground/30" size={20} />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Company Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Industry</label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none appearance-none"
                      >
                        <option value="">Select Industry</option>
                        <option value="Technology">Technology</option>
                        <option value="Finance">Finance</option>
                        <option value="Healthcare">Healthcare</option>
                        <option value="Education">Education</option>
                        <option value="Manufacturing">Manufacturing</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Headquarters</label>
                      <div className="relative">
                        <MapPin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50" />
                        <input
                          type="text"
                          name="headquarters"
                          value={formData.headquarters}
                          onChange={handleInputChange}
                          placeholder="e.g. San Francisco, CA"
                          className="w-full rounded-2xl border border-border/40 bg-background/50 pl-12 pr-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Company Size</label>
                      <select
                        name="companySize"
                        value={formData.companySize}
                        onChange={handleInputChange}
                        className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none appearance-none"
                      >
                        <option value="">Select Size</option>
                        <option value="1-10">1-10 Employees</option>
                        <option value="11-50">11-50 Employees</option>
                        <option value="51-200">51-200 Employees</option>
                        <option value="201-500">201-500 Employees</option>
                        <option value="501-1000">501-1000 Employees</option>
                        <option value="1000+">1000+ Employees</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Corporate Website</label>
                    <div className="relative group">
                      <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors" />
                      <input
                        type="url"
                        name="website"
                        value={formData.website}
                        onChange={handleInputChange}
                        placeholder="https://company.com"
                        className="w-full rounded-2xl border border-border/40 bg-background/50 pl-12 pr-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-primary/20 uppercase tracking-widest"
                    >
                      {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                      Deploy Changes
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {activeTab === "mission" && (
              <motion.div
                key="mission"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-8"
              >
                <form onSubmit={handleSaveProfile} className="space-y-6 rounded-[32px] border border-border/40 bg-card/40 p-8 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold tracking-tight uppercase">Mission & Overview</h2>
                    <Layers className="text-muted-foreground/30" size={20} />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Company Overview</label>
                    <textarea
                      name="overview"
                      value={formData.overview}
                      onChange={handleInputChange}
                      rows={6}
                      placeholder="Describe your company's mission and culture..."
                      className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none resize-none"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Specialties</label>
                    <input
                      type="text"
                      name="specialties"
                      value={formData.specialties}
                      onChange={handleInputChange}
                      placeholder="e.g. AI, SaaS, Fintech (comma separated)"
                      className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">LinkedIn Profile</label>
                      <div className="relative group">
                        <Linkedin size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors" />
                        <input
                          type="text"
                          name="linkedin"
                          value={formData.linkedin}
                          onChange={handleInputChange}
                          className="w-full rounded-2xl border border-border/40 bg-background/50 pl-12 pr-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">GitHub Presence</label>
                      <div className="relative group">
                        <Github size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 group-focus-within:text-primary transition-colors" />
                        <input
                          type="text"
                          name="github"
                          value={formData.github}
                          onChange={handleInputChange}
                          className="w-full rounded-2xl border border-border/40 bg-background/50 pl-12 pr-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-primary/20 uppercase tracking-widest"
                    >
                      {saving ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
                      Update Mission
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
                <form onSubmit={handleUpdatePassword} className="space-y-6 rounded-[32px] border border-border/40 bg-card/40 p-8 backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold tracking-tight uppercase">Portal Security</h2>
                    <Lock className="text-muted-foreground/30" size={20} />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Current Password</label>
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
                        <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">New Portal Key</label>
                        <input
                          type="password"
                          name="newPassword"
                          value={passwordData.newPassword}
                          onChange={handlePasswordChange}
                          className="w-full rounded-2xl border border-border/40 bg-background/50 px-4 py-3 text-sm focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60 ml-1">Confirm New Key</label>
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
                      className="flex items-center gap-2 px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-xl shadow-primary/20 uppercase tracking-widest"
                    >
                      {saving ? <Loader2 size={18} className="animate-spin" /> : <ShieldCheck size={18} />}
                      Update Security
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Right Content (Logo & Meta) ── */}
        <div className="lg:col-span-4 space-y-8">
          {/* Logo Card */}
          <div className="rounded-[32px] border border-border/40 bg-card/40 p-8 backdrop-blur-xl text-center">
            <div className="relative mx-auto mb-6 h-32 w-32 group">
              <div className="h-full w-full overflow-hidden rounded-[24px] border-4 border-background shadow-2xl">
                {avatarPreview ? (
                  <Image
                    src={avatarPreview}
                    alt="Logo"
                    width={128}
                    height={128}
                    className="h-full w-full object-cover"
                    unoptimized
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-primary/10 text-4xl font-black text-primary">
                    {formData.firstName[0]}
                  </div>
                )}
              </div>
              
              <label className="absolute -bottom-2 -right-2 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border/40 bg-background/80 shadow-lg backdrop-blur-md transition-all hover:scale-110 hover:bg-background group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary/50">
                <Camera size={18} />
                <input type="file" className="hidden" accept="image/*" onChange={handleAvatarUpload} />
              </label>
            </div>

            <h3 className="text-lg font-bold tracking-tight uppercase">
              {formData.firstName}
            </h3>
            <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-bold">
              {formData.industry || "Unassigned Industry"}
            </p>

            <div className="mt-8 flex flex-col gap-2">
              <div className="flex items-center justify-between rounded-xl bg-muted/20 px-4 py-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Entity Status</span>
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-primary uppercase">
                  <CheckCircle2 size={12} />
                  Enterprise
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-muted/20 px-4 py-3">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Hiring Tier</span>
                <span className="text-[10px] font-bold text-foreground uppercase">Gold</span>
              </div>
            </div>
          </div>

          {/* Operational Status */}
          <div className="rounded-[32px] border border-border/40 bg-linear-to-br from-primary/10 to-transparent p-8 backdrop-blur-xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary mb-4">
              <Briefcase size={20} />
            </div>
            <h4 className="font-bold text-sm uppercase tracking-widest">Global Reach</h4>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Your company profile is visible to top-tier talent worldwide. Complete your mission statement to increase engagement by up to 40%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
