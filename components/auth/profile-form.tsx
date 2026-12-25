"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { FormField } from "@/components/ui/form-field";
import { useAuth } from "@/components/providers/auth-provider";
import {
  emptyCertification,
  emptyEducation,
  emptyExperience,
  emptyProject,
  normalizeProfile,
  type CareerCertification,
  type CareerEducation,
  type CareerExperience,
  type CareerProject,
  type UserProfile,
} from "@/lib/auth/types";

interface ProfileFormProps {
  onSaved?: () => void;
  submitLabel?: string;
}

const inputClass =
  "mt-2 w-full border border-border bg-background px-3 py-2.5 text-sm focus:border-accent focus:outline-none";

export function ProfileForm({ onSaved, submitLabel = "Save profile" }: ProfileFormProps) {
  const { user, updateProfile } = useAuth();
  const [profile, setProfile] = useState<UserProfile>(normalizeProfile(user?.profile));
  const [skillsText, setSkillsText] = useState((user?.profile.skills || []).join(", "));
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function setField<K extends keyof UserProfile>(key: K, value: UserProfile[K]) {
    setProfile((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const result = await updateProfile({
      ...profile,
      skills: skillsText
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    });
    setSaving(false);
    if (result.error) {
      setError(result.error);
      return;
    }
    setSaved(true);
    onSaved?.();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {saved && (
        <p className="border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800">
          Profile saved. BitnBolt can see these details on your career profile.
        </p>
      )}
      {error && (
        <p className="border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">{error}</p>
      )}

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Basic information</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <FormField label="First name" name="firstName" required value={profile.firstName} onChange={(v) => setField("firstName", v)} />
          <FormField label="Last name" name="lastName" required value={profile.lastName} onChange={(v) => setField("lastName", v)} />
          <FormField label="Phone" name="phone" type="tel" required value={profile.phone} onChange={(v) => setField("phone", v)} />
          <FormField label="Location" name="location" required value={profile.location} onChange={(v) => setField("location", v)} placeholder="City, country" />
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Professional summary</h2>
        <div className="mt-4 space-y-5">
          <FormField label="Headline" name="headline" required value={profile.headline} onChange={(v) => setField("headline", v)} placeholder="e.g. Embedded Firmware Engineer" />
          <FormField label="About you" name="bio" as="textarea" rows={5} value={profile.bio} onChange={(v) => setField("bio", v)} placeholder="Background, interests, and what you want to work on" />
          <FormField label="Preferred roles" name="preferredRoles" value={profile.preferredRoles} onChange={(v) => setField("preferredRoles", v)} placeholder="Firmware intern, IoT developer…" />
          <FormField label="Availability" name="availability" value={profile.availability} onChange={(v) => setField("availability", v)} placeholder="Immediate, 2 months, part-time…" />
          <FormField label="Languages" name="languages" value={profile.languages} onChange={(v) => setField("languages", v)} placeholder="English, Hindi…" />
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Links</h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <FormField label="LinkedIn" name="linkedin" type="url" value={profile.linkedin} onChange={(v) => setField("linkedin", v)} />
          <FormField label="GitHub" name="github" type="url" value={profile.github} onChange={(v) => setField("github", v)} />
          <FormField label="Portfolio" name="portfolio" type="url" value={profile.portfolio} onChange={(v) => setField("portfolio", v)} />
          <FormField label="Website" name="website" type="url" value={profile.website} onChange={(v) => setField("website", v)} />
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Skills</h2>
        <div className="mt-4">
          <FormField label="Skills" name="skills" value={skillsText} onChange={setSkillsText} placeholder="C, RTOS, PCB design, MQTT…" hint="Comma-separated" />
        </div>
      </section>

      <RepeatSection
        title="Projects"
        addLabel="Add project"
        items={profile.projects}
        onAdd={() => setField("projects", [...profile.projects, emptyProject()])}
        onRemove={(index) => setField("projects", profile.projects.filter((_, i) => i !== index))}
        render={(item, index) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Project name" value={item.name} onChange={(name) => updateProject(index, { name })} />
            <Field label="Your role" value={item.role} onChange={(role) => updateProject(index, { role })} />
            <Field label="Technologies" value={item.tech} onChange={(tech) => updateProject(index, { tech })} />
            <Field label="Link" value={item.url} onChange={(url) => updateProject(index, { url })} />
            <div className="sm:col-span-2">
              <Field label="What you built" value={item.description} textarea onChange={(description) => updateProject(index, { description })} />
            </div>
          </div>
        )}
      />

      <RepeatSection
        title="Education"
        addLabel="Add education"
        items={profile.education}
        onAdd={() => setField("education", [...profile.education, emptyEducation()])}
        onRemove={(index) => setField("education", profile.education.filter((_, i) => i !== index))}
        render={(item, index) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="School or college" value={item.school} onChange={(school) => updateEducation(index, { school })} />
            <Field label="Degree" value={item.degree} onChange={(degree) => updateEducation(index, { degree })} />
            <Field label="Field" value={item.field} onChange={(field) => updateEducation(index, { field })} />
            <Field label="Start" value={item.start} onChange={(start) => updateEducation(index, { start })} />
            <Field label="End" value={item.end} onChange={(end) => updateEducation(index, { end })} />
            <div className="sm:col-span-2">
              <Field label="Details" value={item.details} textarea onChange={(details) => updateEducation(index, { details })} />
            </div>
          </div>
        )}
      />

      <RepeatSection
        title="Experience"
        addLabel="Add experience"
        items={profile.experience}
        onAdd={() => setField("experience", [...profile.experience, emptyExperience()])}
        onRemove={(index) => setField("experience", profile.experience.filter((_, i) => i !== index))}
        render={(item, index) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Organization" value={item.organization} onChange={(organization) => updateExperience(index, { organization })} />
            <Field label="Role" value={item.role} onChange={(role) => updateExperience(index, { role })} />
            <Field label="Start" value={item.start} onChange={(start) => updateExperience(index, { start })} />
            <Field label="End" value={item.end} onChange={(end) => updateExperience(index, { end })} />
            <div className="sm:col-span-2">
              <Field label="Details" value={item.details} textarea onChange={(details) => updateExperience(index, { details })} />
            </div>
          </div>
        )}
      />

      <RepeatSection
        title="Certifications"
        addLabel="Add certification"
        items={profile.certifications}
        onAdd={() => setField("certifications", [...profile.certifications, emptyCertification()])}
        onRemove={(index) => setField("certifications", profile.certifications.filter((_, i) => i !== index))}
        render={(item, index) => (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name" value={item.name} onChange={(name) => updateCertification(index, { name })} />
            <Field label="Issuer" value={item.issuer} onChange={(issuer) => updateCertification(index, { issuer })} />
            <Field label="Year" value={item.year} onChange={(year) => updateCertification(index, { year })} />
            <Field label="Link" value={item.url} onChange={(url) => updateCertification(index, { url })} />
          </div>
        )}
      />

      <section>
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Achievements and resume</h2>
        <div className="mt-4 space-y-5">
          <FormField label="Achievements" name="achievements" as="textarea" rows={4} value={profile.achievements} onChange={(v) => setField("achievements", v)} placeholder="Awards, hackathons, publications, leadership" />
          <FormField label="Resume link" name="resumeUrl" type="url" value={profile.resumeUrl} onChange={(v) => setField("resumeUrl", v)} placeholder="https://drive.google.com/..." />
          <FormField label="Resume file name" name="resumeFileName" value={profile.resumeFileName} onChange={(v) => setField("resumeFileName", v)} placeholder="Optional label, such as resume.pdf" />
        </div>
      </section>

      <button
        type="submit"
        disabled={saving}
        className="border border-accent bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground transition-colors hover:border-accent-hover hover:bg-accent-hover disabled:opacity-60"
      >
        {saving ? "Saving…" : submitLabel}
      </button>
    </form>
  );

  function updateProject(index: number, patch: Partial<CareerProject>) {
    setField(
      "projects",
      profile.projects.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }
  function updateEducation(index: number, patch: Partial<CareerEducation>) {
    setField(
      "education",
      profile.education.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }
  function updateExperience(index: number, patch: Partial<CareerExperience>) {
    setField(
      "experience",
      profile.experience.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }
  function updateCertification(index: number, patch: Partial<CareerCertification>) {
    setField(
      "certifications",
      profile.certifications.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
  }
}

function Field({
  label,
  value,
  onChange,
  textarea = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
      {label}
      {textarea ? (
        <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      ) : (
        <input value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} />
      )}
    </label>
  );
}

function RepeatSection<T>({
  title,
  addLabel,
  items,
  onAdd,
  onRemove,
  render,
}: {
  title: string;
  addLabel: string;
  items: T[];
  onAdd: () => void;
  onRemove: (index: number) => void;
  render: (item: T, index: number) => ReactNode;
}) {
  return (
    <section>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">{title}</h2>
        <button type="button" onClick={onAdd} className="text-sm font-medium text-accent hover:text-accent-hover">
          {addLabel}
        </button>
      </div>
      <div className="mt-4 space-y-4">
        {items.length === 0 && <p className="text-sm text-muted">Nothing added yet.</p>}
        {items.map((item, index) => (
          <div key={`${title}-${index}`} className="border border-border bg-surface p-4">
            {render(item, index)}
            <button type="button" onClick={() => onRemove(index)} className="mt-3 text-xs font-medium text-red-700">
              Remove
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
