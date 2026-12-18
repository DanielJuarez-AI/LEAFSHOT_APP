import { useState } from "react";
import { LoginScreen } from "./components/LoginScreen";
import { SignUpScreen } from "./components/SignUpScreen";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { ExploreScreen } from "./components/ExploreScreen";
import { LibraryScreen } from "./components/LibraryScreen";
import { PostsScreen, USER_PROFILES } from "./components/PostsScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { PlantDetailScreen } from "./components/PlantDetailScreen";
import { ScanResultScreen } from "./components/ScanResultScreen";
import { GalleryPickerScreen } from "./components/GalleryPickerScreen";
import { UserPostsScreen } from "./components/UserPostsScreen";
import { OtherUserProfileScreen } from "./components/OtherUserProfileScreen";
import { ChallengesScreen } from "./components/ChallengesScreen";
import { BottomNav } from "./components/BottomNav";
import { getPlantData, PlantData } from "./data/plantsData";
import { useLeafShotState } from "./hooks/useLeafShotState";
import type { MainTab, Screen } from "./types";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("welcome");
  const [screenStack, setScreenStack] = useState<Screen[]>([]);
  const [currentTab, setCurrentTab] = useState<MainTab>("posts");
  const [selectedUser, setSelectedUser] = useState<string | null>(null);
  const [selectedPlant, setSelectedPlant] = useState<PlantData | undefined>(undefined);
  const [resumedQuestion, setResumedQuestion] = useState<string | null>(null);

  const state = useLeafShotState();

  const navigateTo = (next: Screen) => {
    setScreenStack((prev) => [...prev, currentScreen]);
    setCurrentScreen(next);
  };

  const goBack = () => {
    setScreenStack((prev) => {
      if (prev.length === 0) {
        setCurrentScreen("main");
        return prev;
      }
      const nextScreen = prev[prev.length - 1];
      setCurrentScreen(nextScreen);
      return prev.slice(0, -1);
    });
  };

  const resetToScreen = (next: Screen, tab?: MainTab) => {
    setScreenStack([]);
    setCurrentScreen(next);
    if (tab) {
      setCurrentTab(tab);
    }
  };

  const handlePlantClick = (plantName: string) => {
    const data = getPlantData(plantName);
    setSelectedPlant(data ?? undefined);
    navigateTo("plantDetail");
  };

  const handleUserClick = (userName: string) => {
    if (userName in USER_PROFILES) {
      setSelectedUser(userName);
      navigateTo("otherUserProfile");
      return;
    }
    if (userName === state.userProfile.name) {
      resetToScreen("main", "profile");
    }
  };

  const handleTakePhoto = () => {
    setSelectedPlant(undefined);
    setResumedQuestion(null);
    navigateTo("scanResult");
  };

  const handleResumeChat = (plantName: string, question: string) => {
    const data = getPlantData(plantName);
    setSelectedPlant(data ?? undefined);
    setResumedQuestion(question);
    navigateTo("scanResult");
  };

  const handleSelectGalleryPlant = (plant: PlantData) => {
    setSelectedPlant(plant);
    setResumedQuestion(null);
    // Replace galleryPicker on top of stack so Back returns to Library
    setCurrentScreen("scanResult");
  };

  const handleLogin = (email?: string) => {
    if (email) {
      state.handleUpdateProfile({ email });
    }
    resetToScreen("main", "posts");
  };

  const handleSignUp = (data?: { name: string; username: string; email: string }) => {
    if (data && (data.name || data.username || data.email)) {
      state.handleUpdateProfile({
        ...(data.name ? { name: data.name } : {}),
        ...(data.username ? { handle: `@${data.username}` } : {}),
        ...(data.email ? { email: data.email } : {}),
      });
    }
    resetToScreen("main", "posts");
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case "welcome":
        return <WelcomeScreen onGetStarted={() => navigateTo("login")} />;
      case "login":
        return <LoginScreen onLogin={handleLogin} onSignUp={() => navigateTo("signup")} />;
      case "signup":
        return <SignUpScreen onSignUp={handleSignUp} onBack={goBack} />;
      case "settings":
        return (
          <SettingsScreen
            userProfile={state.userProfile}
            onUpdateProfile={state.handleUpdateProfile}
            onToggleTheme={state.handleToggleTheme}
            onLogout={() => resetToScreen("login")}
            onBack={goBack}
          />
        );
      case "plantDetail": {
        const plantName = selectedPlant?.name ?? "Monstera Deliciosa";
        return (
          <PlantDetailScreen
            onBack={goBack}
            plant={selectedPlant}
            isFavorite={state.favoritePlants.includes(plantName)}
            onToggleFavorite={state.handleToggleFavoritePlant}
          />
        );
      }
      case "scanResult":
        return (
          <ScanResultScreen
            plant={selectedPlant}
            resumedQuestion={resumedQuestion}
            onBack={() => {
              setResumedQuestion(null);
              setSelectedPlant(undefined);
              goBack();
            }}
            onSaveToGallery={(plant) => {
              state.handleSavePlantToGallery(plant);
              setResumedQuestion(null);
              setSelectedPlant(undefined);
              resetToScreen("main", "profile");
            }}
            onShareAsPost={(plant) => {
              state.handleSharePlantAsPost(plant);
              setResumedQuestion(null);
              setSelectedPlant(undefined);
              resetToScreen("main", "posts");
            }}
            onNewChatQuestion={state.handleNewChatQuestion}
          />
        );
      case "galleryPicker":
        return (
          <GalleryPickerScreen
            onBack={goBack}
            onSelectImage={handleSelectGalleryPlant}
          />
        );
      case "userPosts":
        return (
          <UserPostsScreen
            userPosts={state.userPosts}
            onBack={goBack}
            onPlantClick={handlePlantClick}
          />
        );
      case "otherUserProfile": {
        const profile = selectedUser ? USER_PROFILES[selectedUser] : null;
        if (!profile) {
          return (
            <PostsScreen
              posts={state.posts}
              onToggleLike={state.handleToggleLike}
              onToggleSave={state.handleToggleSave}
              onAddComment={state.handleAddComment}
              onUserClick={handleUserClick}
              onPlantClick={handlePlantClick}
            />
          );
        }
        return (
          <OtherUserProfileScreen
            user={profile}
            onBack={goBack}
            onPlantClick={handlePlantClick}
          />
        );
      }
      case "main":
        return (
          <>
            {currentTab === "posts" && (
              <PostsScreen
                posts={state.posts}
                onToggleLike={state.handleToggleLike}
                onToggleSave={state.handleToggleSave}
                onAddComment={state.handleAddComment}
                onUserClick={handleUserClick}
                onPlantClick={handlePlantClick}
              />
            )}
            {currentTab === "explore" && <ExploreScreen onPlantClick={handlePlantClick} />}
            {currentTab === "library" && (
              <LibraryScreen
                recentChats={state.recentChats}
                onTakePhoto={handleTakePhoto}
                onPickGallery={() => navigateTo("galleryPicker")}
                onResumeChat={handleResumeChat}
              />
            )}
            {currentTab === "challenges" && (
              <ChallengesScreen
                leafCoins={state.leafCoins}
                streak={state.streak}
                activeChallenges={state.activeChallenges}
                completedChallenges={state.completedChallenges}
                onClaimReward={state.handleClaimReward}
              />
            )}
            {currentTab === "profile" && (
              <ProfileScreen
                userProfile={state.userProfile}
                userPlants={state.userPlants}
                savedCount={state.savedCount}
                onOpenSettings={() => navigateTo("settings")}
                onViewPosts={() => navigateTo("userPosts")}
                onPlantClick={handlePlantClick}
              />
            )}
            <BottomNav
              currentTab={currentTab}
              onTabChange={(tab) => setCurrentTab(tab as MainTab)}
            />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen w-full bg-muted flex items-center justify-center p-4">
      <div
        className={`w-[393px] h-[852px] bg-background text-foreground flex flex-col overflow-hidden rounded-[3rem] shadow-2xl border-8 border-foreground/10 relative ${
          state.userProfile.theme === "dark" ? "dark" : ""
        }`}
      >
        {renderScreen()}
      </div>
    </div>
  );
}
