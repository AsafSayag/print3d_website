/**
 * What the project is for — the screening question on the paid landing page,
 * asked before any contact details. It replaced a budget question (Asaf,
 * 20/12/2026): a developer rarely knows the model's budget in advance, so the
 * page states the minimum instead and asks about the project.
 *
 * A closed list (like lib/leadBudgets.ts): the form sends only the id, and the
 * API maps it to its label, so a visitor can't inject free text into the
 * notification email or the leads sheet through this field. "other" opens the
 * form with the project note required, so the visitor explains it there.
 */
export const LEAD_GOALS = {
  new_building: "שיווק בניין מגורים חדש",
  new_neighborhood: "שיווק שכונה חדשה",
  urban_project: "פרויקט עירוני חדש",
  other: "אחר",
} as const;

export type LeadGoal = keyof typeof LEAD_GOALS;

/** The goal's label, or null for a missing / unknown id. */
export function leadGoalLabel(goal: unknown): string | null {
  return typeof goal === "string" && Object.hasOwn(LEAD_GOALS, goal)
    ? LEAD_GOALS[goal as LeadGoal]
    : null;
}
