export interface CareerProject {
  name: string;
  role: string;
  url: string;
  tech: string;
  description: string;
}

export interface CareerEducation {
  school: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  details: string;
}

export interface CareerExperience {
  organization: string;
  role: string;
  start: string;
  end: string;
  details: string;
}

export interface CareerCertification {
  name: string;
  issuer: string;
  year: string;
  url: string;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  phone: string;
  location: string;
  headline: string;
  bio: string;
  linkedin: string;
  github: string;
  portfolio: string;
  website: string;
  skills: string[];
  education: CareerEducation[];
  experience: CareerExperience[];
  projects: CareerProject[];
  certifications: CareerCertification[];
  languages: string;
  achievements: string;
  availability: string;
  preferredRoles: string;
  resumeUrl: string;
  resumeFileName: string;
}

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  profile: UserProfile;
  profileComplete: boolean;
}

export interface JobApplication {
  id: string;
  jobTitle: string;
  status: string;
  submittedAt: string;
}

export const emptyProject = (): CareerProject => ({
  name: "",
  role: "",
  url: "",
  tech: "",
  description: "",
});

export const emptyEducation = (): CareerEducation => ({
  school: "",
  degree: "",
  field: "",
  start: "",
  end: "",
  details: "",
});

export const emptyExperience = (): CareerExperience => ({
  organization: "",
  role: "",
  start: "",
  end: "",
  details: "",
});

export const emptyCertification = (): CareerCertification => ({
  name: "",
  issuer: "",
  year: "",
  url: "",
});

export const emptyProfile = (): UserProfile => ({
  firstName: "",
  lastName: "",
  phone: "",
  location: "",
  headline: "",
  bio: "",
  linkedin: "",
  github: "",
  portfolio: "",
  website: "",
  skills: [],
  education: [],
  experience: [],
  projects: [],
  certifications: [],
  languages: "",
  achievements: "",
  availability: "",
  preferredRoles: "",
  resumeUrl: "",
  resumeFileName: "",
});

export function isProfileComplete(profile: UserProfile): boolean {
  return Boolean(
    profile.firstName.trim() &&
      profile.lastName.trim() &&
      profile.phone.trim() &&
      profile.location.trim() &&
      profile.headline.trim(),
  );
}

export function displayName(profile: UserProfile, email: string): string {
  const name = `${profile.firstName} ${profile.lastName}`.trim();
  return name || email.split("@")[0];
}

export function normalizeProfile(profile?: Partial<UserProfile> | null): UserProfile {
  const base = emptyProfile();
  if (!profile) return base;
  return {
    ...base,
    ...profile,
    skills: Array.isArray(profile.skills) ? profile.skills : [],
    education: Array.isArray(profile.education) ? profile.education : [],
    experience: Array.isArray(profile.experience) ? profile.experience : [],
    projects: Array.isArray(profile.projects) ? profile.projects : [],
    certifications: Array.isArray(profile.certifications) ? profile.certifications : [],
  };
}
