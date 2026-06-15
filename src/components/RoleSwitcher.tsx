"use client";

import { useEffect, useState } from "react";
import { loadProgress, setRole, type Role } from "@/lib/progressStore";

const roles: Role[] = ["Learner", "Mentor", "Admin"];

export function RoleSwitcher() {
  const [activeRole, setActiveRole] = useState<Role>("Learner");

  useEffect(() => {
    setActiveRole(loadProgress().role);
  }, []);

  return (
    <div className="grid gap-2">
      {roles.map((role) => (
        <button
          key={role}
          type="button"
          onClick={() => {
            setRole(role);
            setActiveRole(role);
          }}
          className={`focus-ring rounded-md border px-3 py-2 text-left text-sm ${
            activeRole === role ? "border-brand bg-white font-semibold text-brand" : "border-line bg-white text-muted"
          }`}
        >
          {role}
        </button>
      ))}
    </div>
  );
}
