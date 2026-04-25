import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 md:px-8 md:py-12">
      <div className="mb-8 flex items-center gap-4 border-b border-border/50 pb-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/50 border border-border">
          <Settings size={24} className="text-muted-foreground" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Account Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your account preferences and profile details.</p>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-muted/10 py-32 text-center">
        <h2 className="text-lg font-bold text-foreground">Settings Coming Soon</h2>
        <p className="mt-2 text-sm text-muted-foreground max-w-sm">
          We're currently building out the settings dashboard. Check back later to update your preferences.
        </p>
      </div>
    </div>
  );
}
