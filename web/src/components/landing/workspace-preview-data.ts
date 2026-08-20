import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Braces,
  CircleGauge,
  Database,
  FileCheck2,
  KeyRound,
  SearchCheck,
  Settings2,
  ShieldX,
  UserRound,
  WalletCards,
} from "lucide-react";

export type ViewId =
  | "overview"
  | "recall"
  | "refusals"
  | "keys"
  | "usage"
  | "channels"
  | "audit"
  | "memories"
  | "billing"
  | "profile"
  | "settings";

export type NavItem = { id: ViewId; label: string; icon: LucideIcon };

export const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  { label: "Overview", items: [{ id: "overview", label: "Dashboard", icon: CircleGauge }] },
  {
    label: "Core features",
    items: [
      { id: "recall", label: "Recall Playground", icon: SearchCheck },
      { id: "refusals", label: "Refusals", icon: ShieldX },
    ],
  },
  {
    label: "Developer",
    items: [
      { id: "keys", label: "API Keys", icon: KeyRound },
      { id: "usage", label: "Usage & Quota", icon: Activity },
      { id: "channels", label: "Channel Status", icon: Braces },
      { id: "audit", label: "Evidence & Audit", icon: FileCheck2 },
      { id: "memories", label: "Stored Memories", icon: Database },
    ],
  },
  {
    label: "Account & billing",
    items: [
      { id: "billing", label: "Billing", icon: WalletCards },
      { id: "profile", label: "Profile", icon: UserRound },
      { id: "settings", label: "Settings", icon: Settings2 },
    ],
  },
];
