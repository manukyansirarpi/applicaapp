import {
  ProfileSchema,
  ExperienceSchema,
  EducationSchema,
  BioSchema,
} from "./schemas";
import {
  ProfileType,
  ExperienceType,
  EducationType,
} from "../types/ProfileTypes";

// Validation functions that return validation results
export const validateProfile = (data: ProfileType) => {
  return ProfileSchema.safeParse(data);
};

export const validateExperience = (data: ExperienceType) => {
  return ExperienceSchema.safeParse(data);
};

export const validateEducation = (data: EducationType) => {
  return EducationSchema.safeParse(data);
};

export const validateBio = (bio: string) => {
  return BioSchema.safeParse({ bio });
};
