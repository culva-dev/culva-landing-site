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
  UserRound,
  WalletCards,
} from "lucide-react";

export type ViewId =
  | "overview"
  | "recall"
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
    label: "Memory",
    items: [
      { id: "memories", label: "Stored Memories", icon: Database },
      { id: "recall", label: "Recall Playground", icon: SearchCheck },
      { id: "audit", label: "Activity", icon: FileCheck2 },
    ],
  },
  {
    label: "Usage",
    items: [
      { id: "usage", label: "Usage Records", icon: Activity },
      { id: "channels", label: "Channel Status", icon: Braces },
    ],
  },
  {
    label: "Developer",
    items: [{ id: "keys", label: "API Keys", icon: KeyRound }],
  },
  {
    label: "Account",
    items: [
      { id: "billing", label: "Billing", icon: WalletCards },
      { id: "profile", label: "Profile", icon: UserRound },
      { id: "settings", label: "Settings", icon: Settings2 },
    ],
  },
];
