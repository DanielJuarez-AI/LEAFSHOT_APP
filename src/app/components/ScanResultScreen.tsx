import { ArrowLeft, Share2, Bookmark, Send, Bot, User, Sparkles } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { PLANTS_DATA, PlantData } from "../data/plantsData";

interface ScanResultScreenProps {
  plant?: PlantData;
  resumedQuestion?: string | null;
  onBack: () => void;
  onSaveToGallery: (plant: PlantData) => void;
  onShareAsPost: (plant: PlantData) => void;
  onNewChatQuestion?: (plantName: string, question: string) => void;
}

interface ChatMessage {
  role: "ai" | "user";
  text: string;
}

function buildContextualReply(plant: PlantData, question: string): string {
  const q = question.toLowerCase();
  if (q.includes("riego") || q.includes("regar") || q.includes("agua") || q.includes("húmed")) {
    return `Sobre el riego de ${plant.name}: ${plant.water}`;
  }
  if (q.includes("luz") || q.includes("sol") || q.includes("sombra") || q.includes("ilumin")) {
    return `En cuanto a la luz para ${plant.name}: ${plant.light}`;
  }
  if (q.includes("temperatura") || q.includes("clima") || q.includes("frío") || q.includes("frio") || q.includes("calor")) {
    return `La temperatura ideal para ${plant.name} es: ${plant.temperature}`;
  }
  if (q.includes("tóxic") || q.includes("toxic") || q.includes("mascota") || q.includes("perro") || q.includes("gato")) {
    return `Toxicidad de ${plant.name}: ${plant.toxicity}.`;
  }
  if (q.includes("consejo") || q.includes("tip") || q.includes("cuidado") || q.includes("recomiend")) {
    return `Consejo para cuidar tu ${plant.name}: ${plant.tip}`;
  }
  if (q.includes("tamaño") || q.includes("tamano") || q.includes("altura") || q.includes("crec") || q.includes("mide")) {
    return `${plant.name} alcanza una altura máxima de ${plant.height} y tiene un crecimiento ${plant.growth.toLowerCase()}.`;
  }
  return `Entiendo. En el caso de la ${plant.name}, lo ideal es mantener un equilibrio. Evita los excesos y observa cómo reaccionan las hojas. ¿Alguna otra consulta?`;
}

export function ScanResultScreen({
  plant,
  resumedQuestion,
  onBack,
  onSaveToGallery,
  onShareAsPost,
  onNewChatQuestion,
}: ScanResultScreenProps) {
  const [resultPlant, setResultPlant] = useState<PlantData | null>(null);
  const [confidence, setConfidence] = useState<string>("94.2");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let currentPlant = plant;
    if (!currentPlant) {
      const plantsArray = Object.values(PLANTS_DATA);
      const randomIndex = Math.floor(Math.random() * plantsArray.length);
      currentPlant = plantsArray[randomIndex];
    }
    setResultPlant(currentPlant);
    setConfidence((Math.random() * (99 - 85) + 85).toFixed(1));

    if (resumedQuestion) {
      setMessages([
        { role: "user", text: resumedQuestion },
        { role: "ai", text: `¡Hola de nuevo! Retomando tu pregunta sobre la ${currentPlant.name}, te sugiero revisar siempre que el sustrato tenga buen drenaje. ¿Te puedo ayudar con algo más?` }
      ]);
    } else {
      setMessages([
        { role: "ai", text: `¡He identificado tu planta! Es una ${currentPlant.name}. ¿Tienes alguna duda sobre sus cuidados o características?` }
      ]);
    }
  }, [plant, resumedQuestion]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = () => {
    const trimmed = inputText.trim();
    if (!trimmed || !resultPlant) return;

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInputText("");
    onNewChatQuestion?.(resultPlant.name, trimmed);

    if (replyTimerRef.current !== null) {
      window.clearTimeout(replyTimerRef.current);
    }

    const activePlant = resultPlant;
    replyTimerRef.current = window.setTimeout(() => {
      replyTimerRef.current = null;
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: buildContextualReply(activePlant, trimmed) }
      ]);
    }, 1000);
  };

  if (!resultPlant) return null;

  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button type="button" onClick={onBack} className="text-white hover:text-white/80 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Resultado del Escaneo</h1>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-4 border border-primary/20 shadow-sm"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-primary/10 p-2 rounded-full">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Coincidencia IA</p>
              <p className="text-sm text-primary font-medium">{confidence}% de confianza</p>
            </div>
          </div>

          <div className="rounded-xl overflow-hidden mb-3 border border-border shadow-sm">
            <ImageWithFallback
              src={resultPlant.image}
              alt={resultPlant.name}
              className="w-full h-48 object-cover"
            />
          </div>

          <h2 className="text-foreground mb-1 text-xl font-bold">{resultPlant.name}</h2>
          <p className="text-sm text-muted-foreground italic mb-3">{resultPlant.scientificName}</p>

          <div className="bg-card rounded-xl p-3 mb-4 shadow-sm border border-border/50">
            <p className="text-sm text-foreground/80 leading-relaxed">
              {resultPlant.description}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => onShareAsPost(resultPlant)}
              className="flex-1 bg-primary text-white py-3 rounded-xl flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
            >
              <Share2 className="w-5 h-5" />
              <span className="text-sm font-semibold">Compartir</span>
            </button>
            <button
              type="button"
              onClick={() => onSaveToGallery(resultPlant)}
              className="flex-1 bg-card text-foreground border border-border py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-muted/50 transition-colors shadow-sm active:scale-[0.98]"
            >
              <Bookmark className="w-5 h-5" />
              <span className="text-sm font-semibold">Guardar</span>
            </button>
          </div>
        </motion.div>

        <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
          <h3 className="mb-4 text-primary font-semibold">Información detectada</h3>

          <div className="space-y-3">
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <p className="text-sm text-muted-foreground">Categoría</p>
              <p className="text-sm font-medium">{resultPlant.category}</p>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <p className="text-sm text-muted-foreground">Dificultad</p>
              <p className="text-sm font-medium">{resultPlant.difficulty}</p>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <p className="text-sm text-muted-foreground">Luz requerida</p>
              <p className="text-sm font-medium text-right max-w-[60%]">{resultPlant.light}</p>
            </div>
            <div className="flex justify-between items-center pb-3 border-b border-border">
              <p className="text-sm text-muted-foreground">Riego</p>
              <p className="text-sm font-medium text-right max-w-[60%]">{resultPlant.water}</p>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">Toxicidad</p>
              <p className="text-sm font-medium text-right max-w-[60%]">{resultPlant.toxicity}</p>
            </div>
          </div>
        </div>

        {/* CHAT CON LA IA */}
        <div className="bg-card rounded-2xl border border-border shadow-md overflow-hidden flex flex-col mt-6">
          <div className="bg-primary/10 p-4 border-b border-primary/20 flex items-center gap-3">
            <div className="bg-primary p-2 rounded-full shadow-sm">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-primary leading-tight">Asistente LeafShot</h3>
              <p className="text-xs text-primary/70">Pregúntame sobre esta planta</p>
            </div>
          </div>
          
          {/* Contenedor de mensajes */}
          <div ref={chatScrollRef} className="p-4 h-64 overflow-y-auto space-y-4 bg-muted/20">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-card border border-border text-primary'}`}>
                  {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${msg.role === 'user' ? 'bg-primary text-white rounded-tr-none shadow-sm' : 'bg-card border border-border text-foreground rounded-tl-none shadow-sm'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Barra de input del chat */}
          <div className="p-3 bg-card border-t border-border flex items-center gap-2">
            <input 
              type="text"
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ej. ¿Qué fertilizante uso?"
              className="flex-1 bg-input-background px-4 py-2.5 rounded-xl text-sm border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 transition-shadow"
            />
            <button 
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="bg-primary p-2.5 rounded-xl text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}