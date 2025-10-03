import { openDB } from "idb";
import {
  EducationType,
  ExperienceType,
  ProfileType,
  SkillType,
} from "../types/ProfileTypes";
import { profile } from "console";

const DB_NAME = "ApplicaAppDB";
const DB_VERSION = 1;

export async function initDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("profile")) {
        db.createObjectStore("profile");
      }
      if (!db.objectStoreNames.contains("experience")) {
        db.createObjectStore("experience", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("education")) {
        db.createObjectStore("education", { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains("bio")) {
        db.createObjectStore("bio");
      }
      if (!db.objectStoreNames.contains("skills")) {
        db.createObjectStore("skills", { keyPath: "id" });
      }
    },
  });
}

// ---------- PROFILE ----------
export async function saveProfile(profile: ProfileType) {
  const db = await initDB();
  await db.put("profile", profile, "profile");
}

export async function saveAvatar(avatar: string) {
  const db = await initDB();
  const profileData = (await db.get("profile", "profile")) ?? null;
  await db.put("profile", { ...profileData, photo: avatar }, "profile");
}

export async function getProfile(): Promise<ProfileType | null> {
  const db = await initDB();
  return (await db.get("profile", "profile")) ?? null;
}

// ---------- EXPERIENCE ----------
export async function saveExperiences(experiences: ExperienceType[]) {
  const db = await initDB();
  await Promise.all(
    experiences.map(async (experience) => db.put("experience", experience))
  );
}

export async function getExperiences(): Promise<ExperienceType[]> {
  const db = await initDB();
  return (await db.getAll("experience")) ?? [];
}

export async function deleteExperience(id: string) {
  const db = await initDB();
  await db.delete("experience", id);
}

// ---------- EDUCATION ----------
export async function saveEducations(educations: EducationType[]) {
  const db = await initDB();
  await Promise.all(
    educations.map(async (education) => db.put("education", education))
  );
}

export async function getEducations(): Promise<EducationType[]> {
  const db = await initDB();
  return (await db.getAll("education")) ?? [];
}

export async function deleteEducation(id: string) {
  const db = await initDB();
  await db.delete("education", id);
}

// ---------- BIO ----------
export async function saveBio(bio: string) {
  const db = await initDB();
  await db.put("bio", bio, "bio");
}

export async function getBio(): Promise<string | null> {
  const db = await initDB();
  return (await db.get("bio", "bio")) ?? null;
}

// ---------- SKILLS ----------

export async function saveSkills(skills: SkillType[]) {
  const db = await initDB();
  await Promise.all(skills.map(async (skill) => db.put("skills", skill)));
}

export async function getSkills(): Promise<SkillType[]> {
  const db = await initDB();
  return (await db.getAll("skills")) ?? [];
}

export async function deleteSkill(id: string) {
  const db = await initDB();
  await db.delete("skills", id);
}

// ---------- RESET DATABASE ----------
export async function resetDatabase() {
  const db = await initDB();

  // Clear all object stores
  await Promise.all([
    db.clear("profile"),
    db.clear("experience"),
    db.clear("education"),
    db.clear("bio"),
    db.clear("skills"),
  ]);
}
