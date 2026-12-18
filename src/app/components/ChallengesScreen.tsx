import { Target, Flame, Trophy, Star, CheckCircle2, ChevronRight, Gift } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

// Tipos para estructurar bien los datos
interface Challenge {
  id: number;
  title: string;
  description: string;
  progress: number;
  total: number;
  rewardText: string;
  rewardCoins: number;
  icon: any;
  color: string;
  bg: string;
}

interface CompletedChallenge {
  id: number;
  title: string;
  date: string;
}

export function ChallengesScreen() {
  // --- ESTADOS INTERNOS ---
  const [leafCoins, setLeafCoins] = useState(350);
  const [streak, setStreak] = useState(5);

  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([
    {
      id: 1,
      title: "Explorador de Desiertos",
      description: "Identifica 3 tipos diferentes de cactus o suculentas.",
      progress: 3, // ¡Este ya está listo para reclamar!
      total: 3,
      rewardText: "150 Monedas Leaf",
      rewardCoins: 150,
      icon: Flame,
      color: "text-orange-500",
      bg: "bg-orange-500/10",
    },
    {
      id: 2,
      title: "Constancia Verde",
      description: "Abre la aplicación 7 días seguidos para regar tus plantas.",
      progress: 5,
      total: 7,
      rewardText: "50 Monedas Leaf",
      rewardCoins: 50,
      icon: Target,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      id: 4,
      title: "Coleccionista Experto",
      description: "Agrega 10 plantas a tu colección personal.",
      progress: 6,
      total: 10,
      rewardText: "200 Monedas Leaf",
      rewardCoins: 200,
      icon: Trophy,
      color: "text-yellow-500",
      bg: "bg-yellow-500/10",
    }
  ]);

  const [completedChallenges, setCompletedChallenges] = useState<CompletedChallenge[]>([
    {
      id: 3,
      title: "Mi Primera Selva",
      date: "Completado el 12 Abr",
    }
  ]);

  // --- FUNCIÓN PARA RECLAMAR PREMIOS ---
  const handleClaimReward = (challenge: Challenge) => {
    // 1. Sumar las monedas al perfil
    setLeafCoins(prev => prev + challenge.rewardCoins);

    // 2. Mover de "Activos" a "Completados"
    setActiveChallenges(prev => prev.filter(c => c.id !== challenge.id));
    
    setCompletedChallenges(prev => [
      {
        id: challenge.id,
        title: challenge.title,
        date: "Completado justo ahora",
      },
      ...prev
    ]);
  };

  return (
    <div className="w-full h-full overflow-y-auto pb-24">
      {/* HEADER Y ESTADÍSTICAS */}
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl shadow-md">
        <h1 className="mb-2 text-2xl font-bold">Retos</h1>
        <p className="text-white/80 text-sm">
          Completa misiones y gana recompensas
        </p>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 flex items-center gap-3">
            <div className="bg-yellow-400/20 p-2 rounded-full">
              <Star className="w-6 h-6 text-yellow-300" />
            </div>
            <div>
              {/* Animación en las monedas cuando cambian de valor */}
              <motion.p 
                key={leafCoins} // Esto fuerza la animación al cambiar el valor
                initial={{ scale: 1.5, color: "#fde047" }}
                animate={{ scale: 1, color: "#ffffff" }}
                className="text-2xl font-bold leading-none"
              >
                {leafCoins}
              </motion.p>
              <p className="text-xs text-white/80 mt-1">Leaf Coins</p>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20 flex items-center gap-3">
            <div className="bg-orange-400/20 p-2 rounded-full">
              <Flame className="w-6 h-6 text-orange-300" />
            </div>
            <div>
              <p className="text-2xl font-bold leading-none">{streak}</p>
              <p className="text-xs text-white/80 mt-1">Días de racha</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* SECCIÓN DE RETOS ACTIVOS */}
        <div>
          <h2 className="text-foreground font-semibold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" /> Retos Activos
          </h2>
          
          <div className="space-y-4">
            {activeChallenges.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4 bg-muted/30 rounded-xl border border-border border-dashed">
                ¡Has completado todos tus retos disponibles!
              </p>
            ) : (
              activeChallenges.map((challenge) => {
                const Icon = challenge.icon;
                const percentage = Math.min((challenge.progress / challenge.total) * 100, 100);
                const isReadyToClaim = challenge.progress >= challenge.total;
                
                return (
                  <div key={challenge.id} className="bg-card rounded-2xl p-4 border border-border shadow-sm flex flex-col">
                    <div className="flex items-start gap-4 mb-3">
                      <div className={`${challenge.bg} p-3 rounded-xl shrink-0`}>
                        <Icon className={`w-6 h-6 ${challenge.color}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-foreground mb-1">{challenge.title}</h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">{challenge.description}</p>
                      </div>
                    </div>

                    {isReadyToClaim ? (
                      // ESTADO: LISTO PARA RECLAMAR
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleClaimReward(challenge)}
                        className="mt-2 w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-white font-bold py-3 rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
                      >
                        <Gift className="w-5 h-5" />
                        Reclamar {challenge.rewardText}
                      </motion.button>
                    ) : (
                      // ESTADO: EN PROGRESO
                      <div className="space-y-3 mt-2">
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-muted-foreground">Progreso</span>
                            <span className="text-primary">{challenge.progress} / {challenge.total}</span>
                          </div>
                          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${percentage}%` }}
                              transition={{ duration: 1, ease: "easeOut" }}
                              className="h-full bg-primary rounded-full"
                            />
                          </div>
                        </div>

                        <div className="pt-3 border-t border-border flex items-center justify-between">
                          <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                            Premio: <span className="text-foreground font-semibold">{challenge.rewardText}</span>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* SECCIÓN DE RETOS COMPLETADOS */}
        <div>
          <h2 className="text-foreground font-semibold mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" /> Completados
          </h2>
          
          <div className="space-y-3">
            {completedChallenges.map((challenge) => (
              <motion.div 
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: "auto", marginBottom: 12 }}
                key={challenge.id} 
                className="bg-muted/30 rounded-2xl p-4 border border-border flex items-center gap-4"
              >
                <div className="bg-green-500/10 p-2 rounded-full shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground strike">{challenge.title}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{challenge.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}