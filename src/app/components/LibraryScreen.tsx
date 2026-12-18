import { Camera, Image as ImageIcon, Sparkles, MessageSquare, ChevronRight, Bot } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { RecentChatItem } from "../types";

interface LibraryScreenProps {
  recentChats: RecentChatItem[];
  onTakePhoto?: () => void;
  onPickGallery?: () => void;
  onResumeChat?: (plantName: string, question: string) => void;
}

export function LibraryScreen({ recentChats, onTakePhoto, onPickGallery, onResumeChat }: LibraryScreenProps) {
  const [analyzing, setAnalyzing] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleTakePhoto = () => {
    if (analyzing) return;
    setAnalyzing(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setAnalyzing(false);
      onTakePhoto?.();
    }, 2000);
  };

  const handleGallery = () => {
    onPickGallery?.();
  };

  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <h1 className="mb-2 text-2xl font-bold">Identificar</h1>
        <p className="text-white/80 text-sm">
          Toma una foto para que la IA la analice
        </p>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 aspect-square flex items-center justify-center border-2 border-dashed border-primary/30">
          {analyzing ? (
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <Sparkles className="w-16 h-16 text-primary animate-pulse" />
                <div className="absolute inset-0 animate-spin">
                  <div className="h-full w-full border-4 border-primary/30 border-t-primary rounded-full" />
                </div>
              </div>
              <p className="text-primary font-medium">Analizando planta...</p>
            </div>
          ) : (
            <div className="text-center">
              <Camera className="w-16 h-16 text-primary/40 mx-auto mb-3" />
              <p className="text-muted-foreground text-sm">
                Presiona un botón para comenzar
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            onClick={handleTakePhoto}
            disabled={analyzing}
            className="bg-primary text-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex flex-col items-center gap-3"
          >
            <div className="bg-white/20 p-4 rounded-full">
              <Camera className="w-8 h-8" />
            </div>
            <span className="font-medium">Tomar Foto</span>
          </button>

          <button
            type="button"
            onClick={handleGallery}
            className="bg-card text-foreground p-6 rounded-2xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] border border-border flex flex-col items-center gap-3"
          >
            <div className="bg-primary/10 p-4 rounded-full">
              <ImageIcon className="w-8 h-8 text-primary" />
            </div>
            <span className="font-medium">Galería</span>
          </button>
        </div>

        <div>
          <h2 className="text-foreground font-semibold mb-4 flex items-center gap-2">
            <Bot className="w-5 h-5 text-primary" /> Consultas de IA recientes
          </h2>
          
          <div className="space-y-3">
            {recentChats.map((chat) => (
              <button 
                type="button"
                key={chat.id}
                onClick={() => onResumeChat?.(chat.plant, chat.preview)}
                className="w-full bg-card hover:bg-muted/50 transition-colors p-4 rounded-2xl border border-border shadow-sm flex items-center gap-4 text-left active:scale-[0.99]"
              >
                <div className="bg-primary/10 p-3 rounded-full shrink-0">
                  <MessageSquare className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="text-sm font-semibold text-foreground truncate pr-2">{chat.plant}</h3>
                    <span className="text-xs text-muted-foreground shrink-0">{chat.date}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{chat.preview}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}