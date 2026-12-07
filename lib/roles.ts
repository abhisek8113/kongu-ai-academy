/** Admin roles. Every staff member has profiles.role = 'admin'; profiles.staff_role narrows what they can do.
 *  staff_role null = Super Admin (everything). */
export type Section =
  | "overview" | "activity" | "students" | "students_edit" | "issues" | "subscriptions" | "submissions" | "labs"
  | "announcements" | "leads" | "internships" | "collaborations" | "batches" | "certificates" | "roles";

export const STAFF_ROLES: Record<string, { label: string; desc: string; sections: Section[] | "all" }> = {
  super: { label: "Super Admin", desc: "Full control, including payments and staff roles", sections: "all" },
  lab_admin: { label: "Laboratory Administrator", desc: "Labs, submissions, students, batches, certificates", sections: ["overview", "activity", "students", "students_edit", "labs", "submissions", "batches", "certificates", "issues"] },
  content_manager: { label: "Content Manager", desc: "Labs publishing, announcements, collaborations", sections: ["overview", "labs", "announcements", "collaborations"] },
  instructor: { label: "Instructor", desc: "Review submissions, view students, batches, certificates", sections: ["overview", "students", "submissions", "batches", "certificates"] },
  support: { label: "Student Support", desc: "Issues, leads, internship applications, view students", sections: ["overview", "students", "issues", "leads", "internships"] },
};

export function can(staffRole: string | null | undefined, section: Section) {
  const r = STAFF_ROLES[staffRole || "super"];
  if (!r) return false;
  return r.sections === "all" || r.sections.includes(section);
}

export function roleLabel(staffRole: string | null | undefined) {
  return STAFF_ROLES[staffRole || "super"]?.label ?? "Staff";
}

/** Admin URL → section, for page guards and navigation. */
export function sectionOf(path: string): Section {
  const seg = path.split("/")[2] || "";
  const map: Record<string, Section> = {
    "": "overview", activity: "activity", students: "students", issues: "issues", subscriptions: "subscriptions",
    submissions: "submissions", labs: "labs", announcements: "announcements", leads: "leads", internships: "internships",
    collaborations: "collaborations", batches: "batches", certificates: "certificates",
  };
  return map[seg] ?? "roles";
}
