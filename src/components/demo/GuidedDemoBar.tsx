"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, Compass, RotateCcw } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { GUIDED_DEMO_STEPS } from "@/data/demo-farmers";
import { UI_COPY, tText } from "@/lib/translations";

function resolveCurrentStep(
  pathname: string,
  selectedPlanId: string | null,
  contextStep: number
): number {
  if (pathname.startsWith("/demo/judge")) return 0;
  if (pathname.startsWith("/demo/ai-intelligence")) return 3;
  if (pathname.startsWith("/demo/farmer")) return 1;
  if (pathname.startsWith("/demo/harvest")) return 2;
  if (pathname.startsWith("/demo/plans")) {
    return selectedPlanId || contextStep === 4 ? 4 : 3;
  }
  if (pathname.startsWith("/demo/buyer")) return 5;
  if (pathname.startsWith("/demo/equipment")) return 6;
  if (pathname.startsWith("/demo/cooperative")) return 5;
  return contextStep;
}

export function GuidedDemoBar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    language,
    guidedStep,
    setGuidedStep,
    selectedPlanId,
    resetAllDemoState,
  } = useDemo();

  const activeStep = resolveCurrentStep(pathname, selectedPlanId, guidedStep);
  if (activeStep === 0) {
    // Judge route renders its own dedicated 6-scene presentation bar
    return null;
  }

  const currentMeta =
    GUIDED_DEMO_STEPS.find((s) => s.stepNumber === activeStep) ??
    GUIDED_DEMO_STEPS[0];

  const handleStepJump = (stepNum: number, route: string) => {
    setGuidedStep(stepNum);
    router.push(route);
  };

  const prevStep = GUIDED_DEMO_STEPS.find(
    (s) => s.stepNumber === activeStep - 1
  );
  const nextStep = GUIDED_DEMO_STEPS.find(
    (s) => s.stepNumber === activeStep + 1
  );

  return (
    <section
      aria-label={
        language === "bn" ? "গাইডেড ডেমো নেভিগেশন" : "Guided demo workspace bar"
      }
      className="border-b border-[#D7E2D8] bg-[#103B2A] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#65A66F]/40 bg-[#176B3A] px-2.5 py-1 text-xs font-semibold text-white">
              <Compass className="h-3.5 w-3.5 text-[#D9A441]" aria-hidden="true" />
              {tText(UI_COPY.nav.simulatedPrototype, language)}
            </span>
            <span className="text-xs font-medium text-[#D9A441] tabular-nums">
              {language === "bn"
                ? `ধাপ ${activeStep} / ৬`
                : `Demo Step ${activeStep} of 6`}
            </span>
            <p aria-live="polite" className="text-xs text-[#DCE8DF] sm:text-sm">
              {tText(currentMeta.summary, language)}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {prevStep ? (
              <button
                type="button"
                onClick={() => handleStepJump(prevStep.stepNumber, prevStep.route)}
                className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 focus-ring"
              >
                <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                {tText(UI_COPY.common.back, language)}
              </button>
            ) : null}

            {nextStep ? (
              <button
                type="button"
                onClick={() => handleStepJump(nextStep.stepNumber, nextStep.route)}
                className="inline-flex items-center gap-1 rounded-lg bg-[#D9A441] px-3 py-1.5 text-xs font-semibold text-[#103B2A] transition-colors hover:bg-[#e5b557] focus-ring"
              >
                {tText(UI_COPY.common.next, language)}: {tText(nextStep.title, language)}
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}

            <button
              type="button"
              onClick={() => {
                resetAllDemoState();
                router.push("/demo/farmer");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-2.5 py-1.5 text-xs font-medium text-[#DCE8DF] transition-colors hover:bg-white/10 hover:text-white focus-ring"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              {tText(UI_COPY.common.resetDemo, language)}
            </button>
          </div>
        </div>

        <nav
          aria-label={language === "bn" ? "ডেমো ধাপসমূহ" : "Demo steps"}
          className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {GUIDED_DEMO_STEPS.map((step) => {
            const isCurrent = step.stepNumber === activeStep;
            const isCompleted = step.stepNumber < activeStep;
            return (
              <Link
                key={step.stepNumber}
                href={step.route}
                onClick={() => setGuidedStep(step.stepNumber)}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors focus-ring ${
                  isCurrent
                    ? "bg-white font-semibold text-[#103B2A]"
                    : isCompleted
                      ? "bg-[#176B3A]/70 text-white hover:bg-[#176B3A]"
                      : "bg-white/10 text-[#DCE8DF] hover:bg-white/15"
                }`}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums ${
                    isCurrent
                      ? "bg-[#176B3A] text-white"
                      : isCompleted
                        ? "bg-[#65A66F] text-[#103B2A]"
                        : "bg-white/15 text-white"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    step.stepNumber
                  )}
                </span>
                <span className="truncate">{tText(step.title, language)}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
