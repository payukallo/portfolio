export interface AboutExperience {
  id: string;
  title: string;
  organization: string;
  description: string;
}

export interface Profile {
  name: string;
  about: string;
  experiences: AboutExperience[];
  role: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  linkedinUrl?: string;
  email?: string;
}
