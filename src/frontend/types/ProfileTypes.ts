export type ProfileType = {
  photo: string;
  firstName: string;
  lastName: string;
  job: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  website: string;
  github: string;
};

export type ExperienceType = {
  id: string;
  title: string;
  organization: string;
  description: string;
  date: string;
};

export type EducationType = {
  id: string;
  title: string;
  university: string;
  date: string;
};

export type SkillType = {
  id: string;
  name: string;
};
