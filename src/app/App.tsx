import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { SignUpScreen } from "./components/SignUpScreen";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { ExploreScreen } from "./components/ExploreScreen";
import { LibraryScreen } from "./components/LibraryScreen";
import { PostsScreen } from "./components/PostsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { PlantDetailScreen } from "./components/PlantDetailScreen";
import { ScanResultScreen } from "./components/ScanResultScreen";
import { GalleryPickerScreen } from "./components/GalleryPickerScreen";
import { UserPostsScreen } from "./components/UserPostsScreen";
import { OtherUserProfileScreen } from "./components/OtherUserProfileScreen";
import { ChallengesScreen } from "./components/ChallengesScreen";
import { USER_PROFILES } from "./components/PostsScreen";
import { BottomNav } from "./components/BottomNav";
import { getPlantData, PlantData } from "./data/plantsData";

type Screen = "welcome" | "login" | "signup" | "main" | "settings" | "plantDetail" | "scanResult" | "galleryPicker" | "userPosts" | "otherUserProfile";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [currentTab, setCurrentTab] = useState("posts");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [selectedPlant, setSelectedPlant] = useState<PlantData | undefined>(undefined);
  const [resumedQuestion, setResumedQuestion] = useState<string | null>(null); // Nuevo estado

  const handlePlantClick = (plantName: string) => {
    const data = getPlantData(plantName);
    setSelectedPlant(data ?? undefined);
    setCurrentScreen("plantDetail");
  };

  const handleUserClick = (userName: string) => {
    setSelectedUser(userName);
    setCurrentScreen("otherUserProfile");
  };

  // Nueva función para retomar el chat
  const handleResumeChat = (plantName: string, question: string) => {
    const data = getPlantData(plantName);
    setSelectedPlant(data ?? undefined);
    setResumedQuestion(question);
    setCurrentScreen("scanResult");
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome":
        return <WelcomeScreen onGetStarted={() => setCurrentScreen("login")} />;
      case "login":
        return <LoginScreen onLogin={() => setCurrentScreen("main")} onSignUp={() => setCurrentScreen("signup")} />;
      case "signup":
        return <SignUpScreen onSignUp={() => setCurrentScreen("main")} onBack={() => setCurrentScreen("login")} />;
      case "settings":
        return <SettingsScreen onBack={() => setCurrentScreen("main")} />;
      case "plantDetail":
        return <PlantDetailScreen onBack={() => setCurrentScreen("main")} plant={selectedPlant} />;
      case "scanResult":
        return (
          <ScanResultScreen
            plant={selectedPlant}
            resumedQuestion={resumedQuestion}
            onBack={() => { 
              setCurrentScreen("main"); 
              setResumedQuestion(null); // Limpiar al salir
              setSelectedPlant(undefined);
            }}
            onSaveToGallery={() => { setCurrentScreen("main"); setCurrentTab("profile"); setResumedQuestion(null); }}
            onShareAsPost={() => { setCurrentScreen("main"); setCurrentTab("posts"); setResumedQuestion(null); }}
          />
        );
      case "galleryPicker":
        return <GalleryPickerScreen onBack={() => setCurrentScreen("main")} onSelectImage={() => setCurrentScreen("scanResult")} />;
      case "userPosts":
        return <UserPostsScreen onBack={() => setCurrentScreen("main")} onPlantClick={handlePlantClick} />;
      case "otherUserProfile": {
        const profile = selectedUser ? USER_PROFILES[selectedUser] : null;
        if (!profile) return null;
        return (
          <OtherUserProfileScreen 
            user={profile} 
            onBack={() => setCurrentScreen("main")} 
            onPlantClick={handlePlantClick}
          />
        );
      }
      case "main":
        return (
          <>
            {currentTab === "posts" && <PostsScreen onUserClick={handleUserClick} onPlantClick={handlePlantClick} />}
            {currentTab === "explore" && <ExploreScreen onPlantClick={handlePlantClick} />}
            {currentTab === "library" && (
              <LibraryScreen 
                onTakePhoto={() => setCurrentScreen("scanResult")} 
                onPickGallery={() => setCurrentScreen("galleryPicker")} 
                onResumeChat={handleResumeChat} // Conectado
              />
            )}
            {currentTab === "challenges" && <ChallengesScreen />}
            {currentTab === "profile" && (
              <ProfileScreen
                onOpenSettings={() => setCurrentScreen("settings")}
                onViewPosts={() => setCurrentScreen("userPosts")}
                onPlantClick={handlePlantClick}
              />
            )}
            <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-muted flex items-center justify-center p-4">
      <div className="w-[393px] h-[852px] bg-background flex flex-col overflow-hidden rounded-[3rem] shadow-2xl border-8 border-foreground/10 relative">
        {renderScreen()}
      </div>
    </div>
  );
}