import type { LucideIcon } from "lucide-react";

export type Screen =
  | "welcome"
  | "login"
  | "signup"
  | "main"
  | "settings"
  | "plantDetail"
  | "scanResult"
  | "galleryPicker"
  | "userPosts"
  | "otherUserProfile";

export type MainTab = "posts" | "explore" | "library" | "challenges" | "profile";

export type ThemeMode = "light" | "dark";

export interface AppUserProfile {
  name: string;
  handle: string;
  email: string;
  avatar: string;
  photosCount: number;
  baseSavedCount: number;
  isPremium: boolean;
  notificationsEnabled: boolean;
  theme: ThemeMode;
}

export interface UserPlantItem {
  id: number;
  name: string;
  image: string;
}

export interface OtherUser {
  name: string;
  handle: string;
  avatar: string;
  plants: number;
  photos: number;
  saved: number;
  gallery: UserPlantItem[];
}

export interface PostComment {
  user: string;
  avatar: string;
  text: string;
  time: string;
}

export interface CommunityPost {
  id: number;
  user: string;
  userAvatar: string;
  plantName: string;
  image: string;
  likes: number;
  time: string;
  description: string;
  liked: boolean;
  saved: boolean;
  commentsData: PostComment[];
}

export interface UserPostItem {
  id: number;
  image: string;
  plantName: string;
  likes: number;
  comments: number;
  date: string;
}

export interface RecentChatItem {
  id: number;
  plant: string;
  date: string;
  preview: string;
}

export interface ChallengeItem {
  id: number;
  title: string;
  description: string;
  progress: number;
  total: number;
  rewardText: string;
  rewardCoins: number;
  icon: LucideIcon;
  color: string;
  bg: string;
}

export interface CompletedChallengeItem {
  id: number;
  title: string;
  date: string;
}
