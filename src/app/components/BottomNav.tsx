import { Home, Search, Camera, Target, User } from "lucide-react"; // Target es el icono de Retos

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: "posts", icon: Home, label: "Inicio" },
    { id: "explore", icon: Search, label: "Explorar" },
    { id: "library", icon: Camera, label: "Identificar" },
    { id: "challenges", icon: Target, label: "Retos" }, // Asegúrate de que este ID coincida con el de App.tsx
    { id: "profile", icon: User, label: "Perfil" },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-card border-t border-border shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-50">
      <div className="w-full grid grid-cols-5 h-20"> {/* grid-cols-5 es vital para los 5 iconos */}
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-1 transition-all duration-300 ${
                isActive ? "text-primary" : "text-muted-foreground hover:text-primary/70"
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-[10px] font-medium">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
