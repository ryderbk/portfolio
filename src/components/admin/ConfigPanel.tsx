import React from "react";
import { useSiteConfig } from "@/context/SiteConfigContext";
import {
  Sun, Moon, Monitor,
  Type, Undo2, Check
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { COLOR_PALETTES, FONT_OPTIONS } from "@/types/site-config";

export default function ConfigPanel() {
  const { config, updateConfig, resolvedTheme, visitorTheme } = useSiteConfig();
  // What this browser is showing right now (admin default, or the website toggle override)
  const activeMode = visitorTheme ?? config.themeMode;
  const { toast } = useToast();

  const ControlGroup = ({ title, children, icon: Icon }: { title: string, children: React.ReactNode, icon?: any }) => (
    <div className="space-y-4 p-6 rounded-2xl border border-border bg-background/50">
      <div className="flex items-center gap-2 border-b border-border pb-3 mb-4">
        {Icon && <Icon size={18} className="text-primary" />}
        <h3 className="font-bold text-lg">{title}</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {children}
      </div>
    </div>
  );

  const ControlItem = ({ label, description, children, fullWidth }: { label: string, description?: string, children: React.ReactNode, fullWidth?: boolean }) => (
    <div className={`space-y-1.5 ${fullWidth ? "md:col-span-2" : ""}`}>
      <div className="flex flex-col">
        <label className="text-sm font-semibold text-foreground">{label}</label>
        {description && <span className="text-xs text-muted-foreground">{description}</span>}
      </div>
      <div className="pt-1">{children}</div>
    </div>
  );

  const selectedPalette = config.selectedPalette || "original";
  const selectedFont = config.selectedFont || "original";

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* ─── Configuration Groups ─── */}
      <div className="grid gap-6">
        <ControlGroup title="Theme & Brand" icon={Sun}>
          <ControlItem label="Theme Mode" description={visitorTheme && visitorTheme !== config.themeMode ? `Showing ${visitorTheme} (website toggle). Public default: ${config.themeMode}. Click to set the public default.` : "Default scheme for the website and admin (visitors can still toggle on the site)"}>
            <div className="flex gap-2 p-1 bg-muted/50 rounded-lg w-fit">
              {([
                { id: "light", icon: Sun },
                { id: "dark", icon: Moon },
                { id: "system", icon: Monitor }
              ] as const).map(({ id, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => {
                    updateConfig({ themeMode: id });
                    toast({ title: "Theme Updated", description: `Switched to ${id} mode.` });
                  }}
                  className={`p-2 rounded-md transition-all ${activeMode === id ? "bg-primary text-primary-foreground shadow-md" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </ControlItem>

          <ControlItem label="Site Theme" description="Cinema is the new UI. Other palettes recolor it; light/dark works on every theme." fullWidth>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {COLOR_PALETTES.map((palette) => {
                const isActive = selectedPalette === palette.id;
                const isOriginal = false;
                const isCinema = palette.id === "cinema";
                const preview = resolvedTheme === "dark" ? palette.dark : palette.light;

                return (
                  <button
                    key={palette.id}
                    onClick={() => {
                      updateConfig({ selectedPalette: palette.id });
                      toast({ title: "Palette Applied", description: `Switched to ${palette.name}.` });
                    }}
                    className={`relative flex flex-col gap-2 p-3 rounded-xl border-2 transition-all text-left group hover:scale-[1.02] active:scale-[0.98] ${
                      isActive
                        ? "border-primary shadow-lg shadow-primary/15 bg-primary/5"
                        : "border-border hover:border-primary/40 bg-background"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check size={12} className="text-primary-foreground" />
                      </div>
                    )}

                    {isOriginal ? (
                      <div className="flex items-center justify-center h-8 rounded-lg bg-muted/50">
                        <Undo2 size={16} className="text-muted-foreground" />
                      </div>
                    ) : (
                      <div className="flex gap-1 h-8">
                        {[preview.bg, preview.surface, preview.accent, preview.text, preview.muted].map((c, i) => (
                          <div
                            key={i}
                            className="flex-1 rounded-md border border-black/10"
                            style={{ backgroundColor: c }}
                          />
                        ))}
                      </div>
                    )}

                    <div>
                      <span className="text-xs font-bold block leading-tight">
                        {isOriginal && <Undo2 size={10} className="inline mr-1 -mt-0.5" />}
                        {palette.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground capitalize">
                        {isCinema ? "New UI · Default" : `${palette.nativeMode} native`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </ControlItem>
        </ControlGroup>

        <ControlGroup title="Typography & Font" icon={Type}>
          <ControlItem label="Font Family" description="Select a premium font for the site" fullWidth>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {FONT_OPTIONS.map((font) => {
                const isActive = selectedFont === font.id;
                const isOriginal = font.id === "original";

                return (
                  <button
                    key={font.id}
                    onClick={() => {
                      updateConfig({ selectedFont: font.id });
                      toast({ title: "Font Applied", description: `Switched to ${font.name}.` });
                    }}
                    className={`relative flex flex-col gap-1.5 p-3 rounded-xl border-2 transition-all text-left group hover:scale-[1.02] active:scale-[0.98] ${
                      isActive
                        ? "border-primary shadow-lg shadow-primary/15 bg-primary/5"
                        : "border-border hover:border-primary/40 bg-background"
                    }`}
                  >
                    {isActive && (
                      <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <Check size={12} className="text-primary-foreground" />
                      </div>
                    )}

                    {isOriginal ? (
                      <div className="flex items-center gap-1.5">
                        <Undo2 size={14} className="text-muted-foreground" />
                        <span className="text-xs font-bold">Original</span>
                      </div>
                    ) : (
                      <span className="text-sm font-semibold truncate pr-6">{font.name}</span>
                    )}

                    <div className="flex flex-col">
                      <span className="text-[10px] text-muted-foreground">{font.type}</span>
                      <span className="text-[10px] text-muted-foreground/70">{font.useFor}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </ControlItem>
        </ControlGroup>
      </div>
    </div>
  );
}
