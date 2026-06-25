"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Lock,
  Shield,
  Camera,
  Save,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Briefcase,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  getAdminProfile,
  updateAdminProfile,
  changeAdminPassword,
  type AdminProfile,
} from "@/services/admin-settings.services";
import { getTokenCookie } from "@/lib/cookie-token";

/* ── Types ── */
type Tab = "profile" | "security";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bio: string;
  title: string;
  location: string;
};

type PasswordState = {
  current: string;
  new: string;
  confirm: string;
};

/* ── Field Component ── */
function Field({
  label,
  icon: Icon,
  id,
  value,
  onChange,
  type = "text",
  placeholder,
  maxLength,
  textarea,
  hint,
}: {
  label: string;
  icon: React.ElementType;
  id: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  maxLength?: number;
  textarea?: boolean;
  hint?: string;
}) {
  const baseClass =
    "w-full rounded-xl border border-border bg-surface-sunken px-4 py-3 text-[13px] font-medium text-foreground placeholder:text-muted-foreground/40 outline-none ring-0 transition-all duration-200 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 focus:bg-background resize-none";

  return (
    <div className="group">
      <label
        htmlFor={id}
        className="block text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-2"
      >
        {label}
      </label>
      <div className="relative">
        <Icon
          size={14}
          className="absolute left-3.5 top-3.5 text-muted-foreground/40 transition-colors group-focus-within:text-primary/60 shrink-0"
        />
        {textarea ? (
          <textarea
            id={id}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            maxLength={maxLength}
            rows={4}
            className={cn(baseClass, "pl-10 pt-3")}
          />
        ) : (
          <input
            id={id}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            maxLength={maxLength}
            className={cn(baseClass, "pl-10")}
          />
        )}
      </div>
      <div className="flex justify-between mt-1.5">
        {hint && (
          <p className="text-[10px] text-muted-foreground/50 font-medium">{hint}</p>
        )}
        {maxLength && (
          <p className="text-[10px] text-muted-foreground/40 font-medium ml-auto">
            {value.length}/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Password Field ── */
function PasswordField({
  label,
  id,
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="group">
      <label
        htmlFor={id}
        className="block text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-2"
      >
        {label}
      </label>
      <div className="relative">
        <Lock
          size={14}
          className="absolute left-3.5 top-3.5 text-muted-foreground/40 transition-colors group-focus-within:text-primary/60"
        />
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-border bg-surface-sunken pl-10 pr-12 py-3 text-[13px] font-medium text-foreground placeholder:text-muted-foreground/40 outline-none ring-0 transition-all duration-200 focus:border-primary/50 focus:ring-2 focus:ring-primary/10 focus:bg-background"
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
        >
          {show ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>
      {hint && (
        <p className="text-[10px] text-muted-foreground/50 font-medium mt-1.5">{hint}</p>
      )}
    </div>
  );
}

/* ── Strength Meter ── */
function PasswordStrength({ password }: { password: string }) {
  const checks = [
    { label: "8+ characters", pass: password.length >= 8 },
    { label: "Uppercase letter", pass: /[A-Z]/.test(password) },
    { label: "Lowercase letter", pass: /[a-z]/.test(password) },
    { label: "Number", pass: /\d/.test(password) },
    { label: "Special character", pass: /[^A-Za-z0-9]/.test(password) },
  ];

  const score = checks.filter((c) => c.pass).length;
  const colors = ["", "#ef4444", "#f97316", "#eab308", "#84cc16", "#22c55e"];
  const labels = ["", "Very Weak", "Weak", "Fair", "Good", "Strong"];

  if (!password) return null;

  return (
    <div className="mt-3 space-y-2">
      <div className="flex gap-1">
        {checks.map((_, i) => (
          <div
            key={i}
            className="h-1 flex-1 rounded-full transition-all duration-300"
            style={{
              background: i < score ? colors[score] : "var(--border)",
            }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {checks.map((c, i) => (
            <span
              key={i}
              className={cn(
                "text-[9px] font-bold uppercase tracking-wider transition-colors",
                c.pass ? "text-green-500" : "text-muted-foreground/30"
              )}
            >
              {c.pass ? "✓" : "○"} {c.label}
            </span>
          ))}
        </div>
        <span
          className="text-[10px] font-black uppercase tracking-widest shrink-0 ml-2"
          style={{ color: colors[score] }}
        >
          {labels[score]}
        </span>
      </div>
    </div>
  );
}

/* ── Avatar Upload Component ── */
function AvatarSection({
  profile,
  onAvatarChange,
}: {
  profile: AdminProfile;
  onAvatarChange: (url: string) => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(profile.avatarUrl);

  const initials = `${profile.firstName?.[0] ?? ""}${profile.lastName?.[0] ?? ""}`.toUpperCase() || "A";

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please upload an image file");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5MB");
      return;
    }

    // Show local preview immediately
    const localUrl = URL.createObjectURL(file);
    setPreview(localUrl);

    setUploading(true);
    try {
      const token = getTokenCookie();
      const formData = new FormData();
      formData.append("avatar", file);

      const API_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:5001/api";
      const res = await fetch(`${API_URL.replace(/\/+$/, "")}/profile/avatar`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Upload failed");
      }

      const data = await res.json();
      const resolvedUrl = data.avatarUrl?.startsWith("http")
        ? data.avatarUrl
        : `${(process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5001")}${data.avatarUrl}`;

      setPreview(resolvedUrl);
      onAvatarChange(resolvedUrl);
      toast.success("Profile photo updated");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to upload avatar");
      setPreview(profile.avatarUrl);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex items-center gap-6 p-5 rounded-2xl bg-surface-sunken border border-border">
      <div className="relative shrink-0">
        <div className="w-20 h-20 rounded-2xl border-2 border-border overflow-hidden shadow-elevated bg-primary/10 flex items-center justify-center">
          {preview ? (
            <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
          ) : (
            <span className="text-2xl font-black text-primary font-display">{initials}</span>
          )}
        </div>
        {uploading && (
          <div className="absolute inset-0 rounded-2xl bg-black/50 flex items-center justify-center">
            <Loader2 size={20} className="text-white animate-spin" />
          </div>
        )}
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-xl bg-primary text-white flex items-center justify-center shadow-shadow-primary hover:scale-110 active:scale-95 transition-all disabled:opacity-50"
        >
          <Camera size={12} />
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-foreground">
          {profile.firstName} {profile.lastName}
        </p>
        <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">
          {profile.role}
        </p>
        <p className="text-[11px] text-muted-foreground/60 font-medium mt-1.5">
          JPG, PNG or WebP · Max 5MB
        </p>
      </div>
    </div>
  );
}

/* ── Main Page ── */
export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);

  const [form, setForm] = useState<FormState>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    bio: "",
    title: "",
    location: "",
  });

  const [passwords, setPasswords] = useState<PasswordState>({
    current: "",
    new: "",
    confirm: "",
  });

  /* Load profile */
  useEffect(() => {
    getAdminProfile()
      .then(({ profile: p }) => {
        setProfile(p);
        setForm({
          firstName: p.firstName,
          lastName: p.lastName,
          email: p.email,
          phone: p.phone,
          bio: p.bio,
          title: p.title,
          location: p.location,
        });
      })
      .catch(() => toast.error("Failed to load profile"))
      .finally(() => setLoading(false));
  }, []);

  const setField = (key: keyof FormState) => (v: string) =>
    setForm((prev) => ({ ...prev, [key]: v }));

  const setPassword = (key: keyof PasswordState) => (v: string) =>
    setPasswords((prev) => ({ ...prev, [key]: v }));

  /* Save profile */
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName.trim()) {
      toast.error("First name is required");
      return;
    }
    setSaving(true);
    setSuccess(null);
    try {
      const { profile: updated } = await updateAdminProfile(form);
      setProfile(updated);
      setSuccess("profile");
      toast.success("Profile saved successfully");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  /* Change password */
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwords.current) {
      toast.error("Please enter your current password");
      return;
    }
    if (passwords.new.length < 6) {
      toast.error("New password must be at least 6 characters");
      return;
    }
    if (passwords.new !== passwords.confirm) {
      toast.error("New passwords don't match");
      return;
    }
    setChangingPassword(true);
    setSuccess(null);
    try {
      await changeAdminPassword({
        currentPassword: passwords.current,
        newPassword: passwords.new,
      });
      setPasswords({ current: "", new: "", confirm: "" });
      setSuccess("password");
      toast.success("Password changed successfully");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to change password");
    } finally {
      setChangingPassword(false);
    }
  };

  const TABS: { id: Tab; label: string; icon: React.ElementType; description: string }[] = [
    {
      id: "profile",
      label: "Profile",
      icon: User,
      description: "Personal information & contact details",
    },
    {
      id: "security",
      label: "Security",
      icon: Shield,
      description: "Password & authentication",
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-primary" />
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/50">
            Loading settings…
          </p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-center">
          <AlertCircle size={32} className="text-destructive" />
          <p className="text-sm font-bold text-foreground">Failed to load settings</p>
          <Button
            size="sm"
            onClick={() => window.location.reload()}
            className="mt-1 rounded-xl text-[10px] font-black uppercase tracking-[0.4em]"
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1000px] mx-auto space-y-6">
      {/* ── Page Header ── */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="text-2xl font-display font-black text-foreground tracking-tight">
            Account Settings
          </h1>
          <p className="text-[10px] font-black text-muted-foreground mt-1 uppercase tracking-[0.4em]">
            Manage your admin profile and preferences
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-primary/5 border border-primary/10">
          <Sparkles size={12} className="text-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">
            Admin Account
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-6">
        {/* ── Sidebar Tabs ── */}
        <div className="space-y-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all duration-200 group relative",
                  isActive
                    ? "bg-primary/10 border border-primary/20 text-primary"
                    : "hover:bg-surface-sunken border border-transparent text-muted-foreground/60 hover:text-foreground"
                )}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200",
                    isActive
                      ? "bg-primary/15 text-primary"
                      : "bg-surface-sunken text-muted-foreground/50 group-hover:bg-primary/5 group-hover:text-primary/60"
                  )}
                >
                  <Icon size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-[12px] font-black tracking-tight",
                      isActive ? "text-primary" : "text-foreground"
                    )}
                  >
                    {tab.label}
                  </p>
                  <p className="text-[9px] font-medium text-muted-foreground/50 mt-0.5 leading-tight">
                    {tab.description}
                  </p>
                </div>
                {isActive && <ChevronRight size={12} className="text-primary/40 shrink-0" />}
              </motion.button>
            );
          })}

          {/* Admin info card */}
          <div className="mt-4 p-4 rounded-xl bg-surface-sunken border border-border space-y-3">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto">
              <span className="text-lg font-black text-primary font-display">
                {profile.firstName[0]}{profile.lastName[0]}
              </span>
            </div>
            <div className="text-center">
              <p className="text-[12px] font-black text-foreground">
                {profile.firstName} {profile.lastName}
              </p>
              <p className="text-[9px] font-black text-primary uppercase tracking-[0.4em] mt-0.5">
                Administrator
              </p>
            </div>
            <div className="pt-2 border-t border-border space-y-1.5">
              <p className="text-[9px] font-medium text-muted-foreground/50 flex items-center gap-1.5">
                <Mail size={9} />
                {profile.email}
              </p>
              {profile.createdAt && (
                <p className="text-[9px] font-medium text-muted-foreground/40">
                  Member since {new Date(profile.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Tab Content ── */}
        <AnimatePresence mode="wait">
          {activeTab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <form onSubmit={handleSaveProfile} className="space-y-4">
                {/* Avatar */}
                <Card className="p-5 border-border bg-card shadow-sm">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-4 flex items-center gap-1.5">
                    <Camera size={12} />
                    Profile Photo
                  </h2>
                  <AvatarSection
                    profile={profile}
                    onAvatarChange={(url) =>
                      setProfile((prev) => prev ? { ...prev, avatarUrl: url } : prev)
                    }
                  />
                </Card>

                {/* Personal Info */}
                <Card className="p-5 border-border bg-card shadow-sm">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-5 flex items-center gap-1.5">
                    <User size={12} />
                    Personal Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field
                      id="firstName"
                      label="First Name"
                      icon={User}
                      value={form.firstName}
                      onChange={setField("firstName")}
                      placeholder="e.g. Mostafa"
                    />
                    <Field
                      id="lastName"
                      label="Last Name"
                      icon={User}
                      value={form.lastName}
                      onChange={setField("lastName")}
                      placeholder="e.g. Nasser"
                    />
                    <Field
                      id="title"
                      label="Title / Role"
                      icon={Briefcase}
                      value={form.title}
                      onChange={setField("title")}
                      placeholder="e.g. Platform Administrator"
                      maxLength={100}
                    />
                    <Field
                      id="location"
                      label="Location"
                      icon={MapPin}
                      value={form.location}
                      onChange={setField("location")}
                      placeholder="e.g. Cairo, Egypt"
                    />
                  </div>
                  <div className="mt-4">
                    <Field
                      id="bio"
                      label="Bio"
                      icon={FileText}
                      value={form.bio}
                      onChange={setField("bio")}
                      placeholder="A short description about you…"
                      maxLength={500}
                      textarea
                    />
                  </div>
                </Card>

                {/* Contact Info */}
                <Card className="p-5 border-border bg-card shadow-sm">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-5 flex items-center gap-1.5">
                    <Mail size={12} />
                    Contact Information
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field
                      id="email"
                      label="Email Address"
                      icon={Mail}
                      type="email"
                      value={form.email}
                      onChange={setField("email")}
                      placeholder="admin@unfold.com"
                      hint="Changing email will require re-login"
                    />
                    <Field
                      id="phone"
                      label="Phone Number"
                      icon={Phone}
                      type="tel"
                      value={form.phone}
                      onChange={setField("phone")}
                      placeholder="+20 100 000 0000"
                    />
                  </div>
                </Card>

                {/* Save Button */}
                <div className="flex items-center justify-end gap-3">
                  <AnimatePresence>
                    {success === "profile" && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-1.5 text-green-500"
                      >
                        <CheckCircle2 size={14} />
                        <span className="text-[11px] font-black uppercase tracking-wider">
                          Saved!
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <Button
                    type="submit"
                    disabled={saving}
                    className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-10 bg-primary shadow-shadow-primary hover:scale-[1.02] active:scale-[0.98] min-w-[120px]"
                  >
                    {saving ? (
                      <>
                        <Loader2 size={14} className="mr-2 animate-spin" />
                        Saving…
                      </>
                    ) : (
                      <>
                        <Save size={14} className="mr-1.5" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          )}

          {activeTab === "security" && (
            <motion.div
              key="security"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <form onSubmit={handleChangePassword} className="space-y-4">
                {/* Change Password */}
                <Card className="p-5 border-border bg-card shadow-sm">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-5 flex items-center gap-1.5">
                    <Lock size={12} />
                    Change Password
                  </h2>
                  <div className="space-y-4">
                    <PasswordField
                      id="current-password"
                      label="Current Password"
                      value={passwords.current}
                      onChange={setPassword("current")}
                      placeholder="Enter your current password"
                    />
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <PasswordField
                          id="new-password"
                          label="New Password"
                          value={passwords.new}
                          onChange={setPassword("new")}
                          placeholder="Enter new password"
                        />
                        <PasswordStrength password={passwords.new} />
                      </div>
                      <PasswordField
                        id="confirm-password"
                        label="Confirm New Password"
                        value={passwords.confirm}
                        onChange={setPassword("confirm")}
                        placeholder="Repeat new password"
                        hint={
                          passwords.confirm && passwords.new !== passwords.confirm
                            ? "⚠ Passwords don't match"
                            : passwords.confirm && passwords.new === passwords.confirm
                            ? "✓ Passwords match"
                            : undefined
                        }
                      />
                    </div>
                  </div>
                </Card>

                {/* Security Info */}
                <Card className="p-5 border-border bg-card shadow-sm">
                  <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground mb-4 flex items-center gap-1.5">
                    <Shield size={12} />
                    Security Tips
                  </h2>
                  <ul className="space-y-2.5">
                    {[
                      "Use a password that is at least 8 characters long",
                      "Include uppercase and lowercase letters, numbers, and symbols",
                      "Never share your admin credentials with anyone",
                      "Change your password regularly, every 90 days is recommended",
                    ].map((tip, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
                        <p className="text-[11px] font-medium text-muted-foreground/70 leading-relaxed">
                          {tip}
                        </p>
                      </li>
                    ))}
                  </ul>
                </Card>

                {/* Save Button */}
                <div className="flex items-center justify-end gap-3">
                  <AnimatePresence>
                    {success === "password" && (
                      <motion.div
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-1.5 text-green-500"
                      >
                        <CheckCircle2 size={14} />
                        <span className="text-[11px] font-black uppercase tracking-wider">
                          Password updated!
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <Button
                    type="submit"
                    disabled={changingPassword || passwords.new !== passwords.confirm}
                    className="rounded-xl font-black uppercase tracking-[0.4em] text-[10px] h-10 bg-primary shadow-shadow-primary hover:scale-[1.02] active:scale-[0.98] min-w-[140px] disabled:opacity-50 disabled:scale-100"
                  >
                    {changingPassword ? (
                      <>
                        <Loader2 size={14} className="mr-2 animate-spin" />
                        Updating…
                      </>
                    ) : (
                      <>
                        <Lock size={14} className="mr-1.5" />
                        Update Password
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
