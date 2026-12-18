import { motion } from "motion/react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImage from "../../imports/image.png";

interface LoginScreenProps {
  onLogin: (email?: string) => void;
  onSignUp: () => void;
}

export function LoginScreen({ onLogin, onSignUp }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [resetMessage, setResetMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email.trim() || undefined);
  };

  const handleForgotPassword = () => {
    setResetMessage(
      email.trim()
        ? `Enviamos instrucciones de recuperación a ${email.trim()}.`
        : "Ingresa tu correo electrónico para recuperar tu contraseña."
    );
  };

  return (
    <div className="w-full h-full bg-background flex flex-col p-8 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex-1 flex flex-col justify-center"
      >
        <div className="mb-8 text-center">
          <ImageWithFallback
            src={logoImage}
            alt="LeafShot Logo"
            className="w-32 h-32 object-contain mx-auto mb-4"
          />
          <h1 className="text-foreground mb-2 text-2xl font-bold">Bienvenido a LeafShot</h1>
          <p className="text-muted-foreground text-sm">Inicia sesión para continuar</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Correo electrónico"
                required
                className="w-full bg-input-background text-foreground pl-12 pr-4 py-3.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>

          <div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Contraseña"
                required
                className="w-full bg-input-background text-foreground pl-12 pr-12 py-3.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleForgotPassword}
            className="w-full text-right text-sm text-primary font-medium hover:underline"
          >
            ¿Olvidaste tu contraseña?
          </button>

          {resetMessage && (
            <p className="text-xs text-primary text-center bg-muted/50 rounded-lg px-3 py-2">
              {resetMessage}
            </p>
          )}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="w-full bg-primary text-white font-semibold py-4 rounded-xl shadow-md hover:shadow-lg hover:bg-primary/90 transition-all"
          >
            Iniciar sesión
          </motion.button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-background text-muted-foreground">o</span>
            </div>
          </div>

          {/* BOTÓN DE GOOGLE */}
          <button
            type="button"
            onClick={() => onLogin()}
            className="w-full bg-white text-gray-700 py-3.5 rounded-xl border border-gray-200 shadow-sm hover:bg-gray-50 transition-all flex items-center justify-center gap-3 font-medium mb-4 active:scale-[0.98]"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.16v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.16C1.43 8.55 1 10.22 1 12s.43 3.45 1.16 4.93l3.68-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.16 7.07l3.68 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Continuar con Google
          </button>

          <button
            type="button"
            onClick={onSignUp}
            className="w-full bg-card text-foreground py-3.5 rounded-xl border-2 border-border font-medium hover:bg-muted/50 transition-colors active:scale-[0.98]"
          >
            Crear cuenta nueva
          </button>
        </form>
      </motion.div>

      <p className="text-center text-xs text-muted-foreground mt-8">
        Al continuar, aceptas nuestros términos y condiciones
      </p>
    </div>
  );
}