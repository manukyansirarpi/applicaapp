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

// // Helper function to get first error message
// export const getFirstError = (error: any): string | null => {
//   if (error?.issues?.[0]?.message) {
//     return error.issues[0].message;
//   }
//   return null;
// };

// // Helper function to get all error messages
// export const getAllErrors = (error: any): string[] => {
//   if (error?.issues) {
//     return error.issues.map((issue: any) => issue.message);
//   }
//   return [];
// };
