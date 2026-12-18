import { Target, Flame, Trophy, Star, CheckCircle2, Gift } from "lucide-react";
import { motion } from "motion/react";
import type { ChallengeItem, CompletedChallengeItem } from "../types";

interface ChallengesScreenProps {
  leafCoins: number;
  streak: number;
  activeChallenges: ChallengeItem[];
  completedChallenges: CompletedChallengeItem[];
  onClaimReward: (challenge: ChallengeItem) => void;
}

export function ChallengesScreen({
  leafCoins,
  streak,
  activeChallenges,
  completedChallenges,
  onClaimReward,
}: ChallengesScreenProps) {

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
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onClaimReward(challenge)}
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
                  <h3 className="text-sm font-semibold text-foreground line-through">{challenge.title}</h3>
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