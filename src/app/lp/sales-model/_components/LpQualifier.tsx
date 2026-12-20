"use client";

import { useEffect, useRef, useState } from "react";
import { LeadForm } from "@/components/ui/LeadForm";
import { trackEvent } from "@/lib/analyticsClient";
import { LEAD_GOALS, type LeadGoal } from "@/lib/leadGoals";
import { LP_GATE, LP_LOCATION, LP_THANK_YOU_PATH } from "../content";

const GOAL_IDS = Object.keys(LEAD_GOALS) as LeadGoal[];

/**
 * The page's screening step, and its only way to reach us: it states the
 * minimum budget for a model, then asks one question — what the project is
 * for — before any contact details. Picking a goal opens the form, with the
 * goal recorded on the lead; "other" makes the project note required, so the
 * visitor explains it there.
 *
 * Nothing else on the landing page offers a phone number or WhatsApp, so an
 * enquiry can't skip the question.
 */
export function LpQualifier() {
  const [goal, setGoal] = useState<LeadGoal | null>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const answered = useRef(false);

  // Each step replaces the previous one in place, so move focus to the new
  // step's heading: keyboard and screen-reader users land on what changed.
  useEffect(() => {
    if (!answered.current) return;
    headingRef.current?.focus();
  }, [goal]);

  const choose = (next: LeadGoal | null) => {
    answered.current = true;
    setGoal(next);
    if (next) {
      // GA4 directly, and the campaign's GTM container (dataLayer event), so
      // Google Ads can count the step as a secondary conversion.
      trackEvent("project_goal_select", { goal: next, location: LP_LOCATION });
      window.dataLayer?.push({ event: "lp_goal_select", goal: next });
    }
  };

  if (goal === null) {
    return (
      <div id="lead" className="lp-gate lp-gate--ask">
        <div>
          <p className="lp-gate-minimum">{LP_GATE.minimum}</p>
          <h2 ref={headingRef} tabIndex={-1} className="lp-gate-title">
            {LP_GATE.question}
          </h2>
        </div>
        <div className="lp-gate-options lp-gate-options--four">
          {GOAL_IDS.map((id) => (
            <button key={id} type="button" className="lp-gate-option" onClick={() => choose(id)}>
              {LEAD_GOALS[id]}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const other = goal === "other";
  return (
    <div id="lead" className="lp-gate lp-gate--form">
      <h2 ref={headingRef} tabIndex={-1} className="lp-gate-title">
        {LP_GATE.formTitle}
      </h2>
      <p className="lp-gate-hint">
        {LP_GATE.goalLabel} {LEAD_GOALS[goal]}
        {" · "}
        <button type="button" className="lp-gate-back" onClick={() => choose(null)}>
          {LP_GATE.change}
        </button>
      </p>
      <div className="mt-5">
        <LeadForm
          // A fresh form when the goal changes, so "other"'s required note
          // doesn't carry a stale error into another goal.
          key={goal}
          location={LP_LOCATION}
          source="lp_sales_model"
          emailOptional
          goal={goal}
          noteRequired={other}
          noteLabel={other ? LP_GATE.noteLabelOther : LP_GATE.noteLabel}
          successRedirectPath={LP_THANK_YOU_PATH}
        />
      </div>
    </div>
  );
}
