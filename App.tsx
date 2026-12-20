import { useState } from 'react';
import { BiodataSection } from './components/BiodataSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProjectModal, ResumeModal } from './components/Modals';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import {
  BiodataOptionalFields,
  PERSONAL_INFO,
  PROFILE_PHOTO_URL,
  ProjectItem,
} from './data/resumeData';

const STORAGE_BIODATA_KEY = 'mridula_portfolio_biodata_fields';

const EMPTY_BIODATA_FIELDS: BiodataOptionalFields = {
  dateOfBirth: '',
  parentName: '',
  nationality: '',
  gender: '',
  maritalStatus: '',
};

function readStoredBiodata(): BiodataOptionalFields {
  try {
    const raw = window.localStorage.getItem(STORAGE_BIODATA_KEY);
    if (!raw) return EMPTY_BIODATA_FIELDS;
    const parsed = JSON.parse(raw) as Partial<BiodataOptionalFields>;
    return {
      dateOfBirth: parsed.dateOfBirth ?? '',
      parentName: parsed.parentName ?? '',
      nationality: parsed.nationality ?? '',
      gender: parsed.gender ?? '',
      maritalStatus: parsed.maritalStatus ?? '',
    };
  } catch {
    return EMPTY_BIODATA_FIELDS;
  }
}

export default function App() {
  const [biodataOptional, setBiodataOptional] = useState<BiodataOptionalFields>(readStoredBiodata);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleSaveBiodataFields = (fields: BiodataOptionalFields) => {
    setBiodataOptional(fields);
    try {
      window.localStorage.setItem(STORAGE_BIODATA_KEY, JSON.stringify(fields));
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  };

  const linkedInUrl = PERSONAL_INFO.defaultLinkedIn;
  const githubUrl = PERSONAL_INFO.defaultGitHub;

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-zinc-950">
      <Header />

      <main className="flex-1">
        <HeroSection
          linkedInUrl={linkedInUrl}
          githubUrl={githubUrl}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <SkillsSection />
        <CredentialsSection />
        <BiodataSection
          profilePhotoUrl={PROFILE_PHOTO_URL}
          optionalFields={biodataOptional}
          onSaveOptionalFields={handleSaveBiodataFields}
        />
        <ContactSection
          linkedInUrl={linkedInUrl}
          githubUrl={githubUrl}
        />
      </main>

      <Footer
        linkedInUrl={linkedInUrl}
        githubUrl={githubUrl}
        onOpenResume={() => setResumeOpen(true)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
