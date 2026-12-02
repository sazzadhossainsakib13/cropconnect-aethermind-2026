import type { ConfirmationState } from "@/types/demo";

interface StatusBadgeProps {
  state: ConfirmationState;
  label: string;
}

const STATE_STYLES: Record<ConfirmationState, string> = {
  confirmed:
    "bg-[#E6F4EC] text-[#103B2A] border-[#9FD0B2]",
  pending:
    "bg-[#FEF6E6] text-[#6E4B0A] border-[#E7C67A]",
  tentative:
    "bg-[#FFF8EB] text-[#7D5208] border-[#E5C16C]",
  not_required:
    "bg-[#EEF2EE] text-[#3B4F42] border-[#CED9D0]",
  illustrative:
    "bg-[#EEF6EF] text-[#176B3A] border-[#B4D4B9]",
};

const DOT_STYLES: Record<ConfirmationState, string> = {
  confirmed: "bg-[#176B3A]",
  pending: "bg-[#D9A441]",
  tentative: "bg-[#D9A441]",
  not_required: "bg-[#6C7E72]",
  illustrative: "bg-[#65A66F]",
};

export function StatusBadge({ state, label }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATE_STYLES[state]}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${DOT_STYLES[state]}`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </span>
  );
}
