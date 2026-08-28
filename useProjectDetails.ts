import { useMemo } from "react";
import {
  PROJECT_DETAILS,
  STORAGE_KEYS,
  type ProjectDetails,
  type TeamMember,
} from "@/data/project";
import { useLocalStorage } from "@/hooks/useLocalStorage";

/**
 * Migrates any older shape saved in localStorage to the current
 * `ProjectDetails` shape. If the stored value pre-dates the team change
 * it will still have `studentName` / `rollNumber` — those are lifted into
 * the first slot of the new `team` array.
 */
function migrate(raw: unknown): ProjectDetails {
  const record = (raw ?? {}) as Record<string, unknown>;
  const defaults = PROJECT_DETAILS;

  const rawTeam = Array.isArray(record.team) ? (record.team as unknown[]) : null;
  const legacyStudentName =
    typeof record.studentName === "string" ? record.studentName : "";
  const legacyRollNumber =
    typeof record.rollNumber === "string" ? record.rollNumber : "";

  const normalise = (entry: unknown, fallback: TeamMember): TeamMember => {
    if (entry && typeof entry === "object") {
      const value = entry as Record<string, unknown>;
      return {
        name: typeof value.name === "string" ? value.name : fallback.name,
        rollNumber:
          typeof value.rollNumber === "string"
            ? value.rollNumber
            : fallback.rollNumber,
      };
    }
    return fallback;
  };

  const team: [TeamMember, TeamMember, TeamMember] = rawTeam
    ? [
        normalise(rawTeam[0], defaults.team[0]),
        normalise(rawTeam[1], defaults.team[1]),
        normalise(rawTeam[2], defaults.team[2]),
      ]
    : [
        // Merge the legacy single-student fields into slot 1 if they exist,
        // otherwise fall back to the seeded team from data/project.ts.
        {
          name: legacyStudentName || defaults.team[0].name,
          rollNumber: legacyRollNumber || defaults.team[0].rollNumber,
        },
        defaults.team[1],
        defaults.team[2],
      ];

  const stringField = (key: keyof ProjectDetails, fallback: string) =>
    typeof record[key] === "string" ? (record[key] as string) : fallback;

  return {
    projectTitle: stringField("projectTitle", defaults.projectTitle),
    projectType: stringField("projectType", defaults.projectType),
    course: stringField("course", defaults.course),
    college: stringField("college", defaults.college),
    team,
    facultyGuide: stringField("facultyGuide", defaults.facultyGuide),
    academicYear: stringField("academicYear", defaults.academicYear),
    contactEmail: stringField("contactEmail", defaults.contactEmail),
  };
}

/**
 * Project details that the student can edit from the Project Details page.
 * Edits are kept in localStorage so the same information appears in the
 * footer, the contact page and the project page.
 */
export function useProjectDetails() {
  const [raw, setRaw, reset] = useLocalStorage<unknown>(
    STORAGE_KEYS.project,
    PROJECT_DETAILS,
  );

  const details = useMemo(() => migrate(raw), [raw]);

  const setDetails = (
    next: ProjectDetails | ((prev: ProjectDetails) => ProjectDetails),
  ) => {
    setRaw((prev: unknown) =>
      typeof next === "function"
        ? (next as (previous: ProjectDetails) => ProjectDetails)(migrate(prev))
        : next,
    );
  };

  return { details, setDetails, reset };
}
