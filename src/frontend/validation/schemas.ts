import { z } from "zod";

// Common validation patterns
const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
const urlRegex = /^https?:\/\/.+/;
export const ProfileSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(40, "First name must be less than 30 characters")
    .regex(
      /^[a-zA-Z\s'-]+$/,
      "First name can only contain letters, spaces, hyphens, and apostrophes"
    ),

  lastName: z
    .string()
    .min(1, "Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(40, "Last name must be less than 30 characters")
    .regex(
      /^[a-zA-Z\s'-]+$/,
      "Last name can only contain letters, spaces, hyphens, and apostrophes"
    ),

  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address")
    .max(100, "Email must be less than 100 characters"),

  phone: z
    .string()
    .optional()
    .refine((val) => !val || phoneRegex.test(val), {
      message:
        "Please enter a valid phone number (e.g., +1 (555) 123-4567 or +44 20 7946 0958)",
    }),

  job: z
    .string()
    .min(1, "Job title is required")
    .min(2, "Job title must be at least 2 characters")
    .max(100, "Job title must be less than 100 characters"),

  linkedin: z
    .string()
    .optional()
    .refine((val) => !val || val === "" || urlRegex.test(val), {
      message:
        "Please enter a valid LinkedIn URL (e.g., https://linkedin.com/in/username)",
    }),

  website: z
    .string()
    .optional()
    .refine((val) => !val || val === "" || urlRegex.test(val), {
      message:
        "Please enter a valid website URL (e.g., https://yourwebsite.com)",
    }),

  github: z
    .string()
    .optional()
    .refine((val) => !val || val === "" || urlRegex.test(val), {
      message:
        "Please enter a valid GitHub URL (e.g., https://github.com/username)",
    }),

  location: z
    .string()
    .optional()
    .refine((val) => !val || val === "" || val.length >= 2, {
      message: "Location must be at least 2 characters",
    })
    .refine((val) => !val || val === "" || val.length <= 100, {
      message: "Location must be less than 100 characters",
    })
    .refine((val) => !val || val === "" || /^[a-zA-Z\s,.-]+$/.test(val), {
      message:
        "Location can only contain letters, spaces, commas, periods, and hyphens",
    }),

  photo: z.string().optional(),
});

export const ExperienceSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3, "Job title is required"),
  organization: z.string().min(3, "Organization is required"),
  description: z.string().min(30, "Description must be at least 30 characters"),
  date: z.string().regex(/^\d{4}-\d{2}$/, "Date must be in YYYY-MM format"),
});

export const EducationSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3, "Degree/Title is required"),
  university: z.string().min(3, "University is required"),
  date: z.string().regex(/^\d{4}-\d{2}$/, "Date must be in YYYY-MM format"),
});

export const BioSchema = z.object({
  bio: z
    .string()
    .min(1, "Professional summary is required")
    .min(50, "Professional summary must be at least 50 characters")
    .max(999, "Professional summary must be 1000 characters or less")
    .refine((val) => val.trim().length >= 50, {
      message:
        "Professional summary must be at least 50 characters (excluding spaces)",
    }),
});

// Export types for TypeScript
export type ProfileValidationType = z.infer<typeof ProfileSchema>;
export type ExperienceValidationType = z.infer<typeof ExperienceSchema>;
export type EducationValidationType = z.infer<typeof EducationSchema>;
export type BioValidationType = z.infer<typeof BioSchema>;
