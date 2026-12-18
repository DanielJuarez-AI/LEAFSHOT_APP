import { ArrowLeft, User, Mail, Camera, Palette, Bell, Lock, LogOut, Crown, Check } from "lucide-react";
import { useRef, useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import type { AppUserProfile } from "../types";

interface SettingsScreenProps {
  userProfile: AppUserProfile;
  onUpdateProfile: (patch: Partial<AppUserProfile>) => void;
  onToggleTheme: () => void;
  onLogout: () => void;
  onBack: () => void;
}

export function SettingsScreen({
  userProfile,
  onUpdateProfile,
  onToggleTheme,
  onLogout,
  onBack,
}: SettingsScreenProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [editingField, setEditingField] = useState<"handle" | "email" | "password" | null>(null);
  const [draftHandle, setDraftHandle] = useState(userProfile.handle);
  const [draftEmail, setDraftEmail] = useState(userProfile.email);
  const [draftPassword, setDraftPassword] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onUpdateProfile({ avatar: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveHandle = () => {
    const cleaned = draftHandle.trim();
    if (cleaned) {
      onUpdateProfile({ handle: cleaned.startsWith("@") ? cleaned : `@${cleaned}` });
    }
    setEditingField(null);
  };

  const handleSaveEmail = () => {
    const cleaned = draftEmail.trim();
    if (cleaned) {
      onUpdateProfile({ email: cleaned });
    }
    setEditingField(null);
  };

  const handleSavePassword = () => {
    if (!draftPassword.trim()) return;
    setDraftPassword("");
    setPasswordSaved(true);
    setEditingField(null);
  };

  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button type="button" onClick={onBack} className="text-white hover:text-white/80 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Configuración</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* PREMIUM BANNER INTEGRADO */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          
          <div className="flex items-center gap-4 mb-5 relative z-10">
            <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">LeafShot Premium</h3>
              <p className="text-white/90 text-xs font-medium">Lleva tu colección al siguiente nivel</p>
            </div>
          </div>
          
          <ul className="space-y-2 mb-6 relative z-10">
            <li className="flex items-center gap-2 text-sm text-white/95">
              <Check className="w-5 h-5 text-amber-100" /> Escaneos ilimitados
            </li>
            <li className="flex items-center gap-2 text-sm text-white/95">
              <Check className="w-5 h-5 text-amber-100" /> Alojamiento de plantas ilimitado
            </li>
            <li className="flex items-center gap-2 text-sm text-white/95">
              <Check className="w-5 h-5 text-amber-100" /> Retos premium exclusivos
            </li>
          </ul>
          
          <button
            type="button"
            onClick={() => onUpdateProfile({ isPremium: !userProfile.isPremium })}
            className="w-full bg-white text-orange-600 py-3.5 rounded-2xl font-bold text-sm shadow-md hover:bg-white/90 transition-all active:scale-[0.98] relative z-10"
          >
            {userProfile.isPremium ? "Premium activo" : "Actualizar ahora"}
          </button>
        </div>

        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="mb-4 text-primary dark:text-[#95d5b2] font-semibold">Perfil</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                  <ImageWithFallback
                    src={userProfile.avatar}
                    alt="Foto de perfil"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium">Foto de perfil</p>
                  <p className="text-xs text-muted-foreground">{userProfile.name}</p>
                </div>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-primary dark:text-[#95d5b2] hover:bg-primary/10 dark:hover:bg-[#95d5b2]/15 p-2 rounded-full transition-colors"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Nombre de usuario</p>
                    <p className="text-xs text-muted-foreground">{userProfile.handle}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDraftHandle(userProfile.handle);
                    setEditingField(editingField === "handle" ? null : "handle");
                  }}
                  className="text-xs font-semibold text-primary dark:text-[#95d5b2]"
                >
                  Editar
                </button>
              </div>
              {editingField === "handle" && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="text"
                    value={draftHandle}
                    onChange={(e) => setDraftHandle(e.target.value)}
                    className="flex-1 bg-input-background text-foreground px-3 py-1.5 rounded-lg border border-border text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <button
                    type="button"
                    onClick={handleSaveHandle}
                    className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-semibold"
                  >
                    Guardar
                  </button>
                </div>
              )}
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Correo electrónico</p>
                    <p className="text-xs text-muted-foreground">{userProfile.email}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setDraftEmail(userProfile.email);
                    setEditingField(editingField === "email" ? null : "email");
                  }}
                  className="text-xs font-semibold text-primary dark:text-[#95d5b2]"
                >
                  Editar
                </button>
              </div>
              {editingField === "email" && (
                <div className="flex gap-2 mt-2">
                  <input
                    type="email"
                    value={draftEmail}
                    onChange={(e) => setDraftEmail(e.target.value)}
                    className="flex-1 bg-input-background text-foreground px-3 py-1.5 rounded-lg border border-border text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                  <button
                    type="button"
                    onClick={handleSaveEmail}
                    className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-semibold"
                  >
                    Guardar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="mb-4 text-primary dark:text-[#95d5b2] font-semibold">Preferencias</h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Palette className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Tema de la app</p>
                  <p className="text-xs text-muted-foreground">
                    {userProfile.theme === "dark" ? "Oscuro" : "Claro"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                className="px-4 py-2 bg-primary/10 dark:bg-[#95d5b2]/15 text-primary dark:text-[#95d5b2] rounded-lg text-xs font-semibold hover:bg-primary/20 dark:hover:bg-[#95d5b2]/25 transition-colors"
              >
                Cambiar
              </button>
            </div>

            <div className="border-t border-border pt-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-medium">Notificaciones</p>
                    <p className="text-xs text-muted-foreground">
                      {userProfile.notificationsEnabled ? "Activadas" : "Desactivadas"}
                    </p>
                  </div>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input
                    type="checkbox"
                    checked={userProfile.notificationsEnabled}
                    onChange={(e) => onUpdateProfile({ notificationsEnabled: e.target.checked })}
                    className="sr-only peer"
                  />
                  <div className="w-full h-full bg-switch-background rounded-full peer-checked:bg-primary transition-colors cursor-pointer"></div>
                  <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-4 border border-border">
          <h3 className="mb-4 text-primary dark:text-[#95d5b2] font-semibold">Seguridad</h3>

          <div className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setPasswordSaved(false);
                setEditingField(editingField === "password" ? null : "password");
              }}
              className="w-full flex items-center justify-between hover:bg-muted/50 p-2 -mx-2 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-muted-foreground" />
                <p className="text-sm font-medium">Cambiar contraseña</p>
              </div>
              <span className="text-muted-foreground">›</span>
            </button>
            {editingField === "password" && (
              <div className="flex gap-2">
                <input
                  type="password"
                  value={draftPassword}
                  onChange={(e) => setDraftPassword(e.target.value)}
                  placeholder="Nueva contraseña"
                  className="flex-1 bg-input-background text-foreground px-3 py-1.5 rounded-lg border border-border text-xs focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <button
                  type="button"
                  onClick={handleSavePassword}
                  className="px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-semibold"
                >
                  Guardar
                </button>
              </div>
            )}
            {passwordSaved && (
              <p className="text-xs text-primary">Contraseña actualizada.</p>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full bg-destructive/10 text-destructive py-4 rounded-xl flex items-center justify-center gap-2 font-semibold hover:bg-destructive/20 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </div>
  );
}