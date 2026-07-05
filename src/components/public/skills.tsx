"use client";

import { motion } from "framer-motion";
import { Code2, Boxes, Database, Wrench } from "lucide-react";
import { Section } from "@/components/ui/section";
import type { Skill } from "@/lib/types";

const CATEGORY_META: Record<string, { icon: typeof Code2; order: number }> = {
  Languages: { icon: Code2, order: 1 },
  Frameworks: { icon: Boxes, order: 2 },
  Technologies: { icon: Database, order: 3 },
  Tools: { icon: Wrench, order: 4 },
};

function SkillBar({ skill, index }: { skill: Skill; index: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-sm font-medium text-foreground">{skill.name}</span>
        <span className="font-mono text-xs text-muted-foreground">
          {skill.proficiency}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          className="h-full rounded-full bg-accent-gradient"
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.proficiency}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.9, delay: index * 0.05, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

export function Skills({ skills }: { skills: Skill[] }) {
  const categories = Array.from(new Set(skills.map((s) => s.category))).sort(
    (a, b) => (CATEGORY_META[a]?.order ?? 99) - (CATEGORY_META[b]?.order ?? 99)
  );

  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={<>The tools I build with</>}
      description="A functional-first toolkit spanning frontend, backend, and everything I lean on to ship reliable software."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {categories.map((category, ci) => {
          const Icon = CATEGORY_META[category]?.icon ?? Wrench;
          const items = skills
            .filter((s) => s.category === category)
            .sort((a, b) => a.sort_order - b.sort_order);
          return (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: ci * 0.08 }}
              className="glass p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-semibold">{category}</h3>
              </div>
              <div className="space-y-4">
                {items.map((skill, i) => (
                  <SkillBar key={skill.id} skill={skill} index={i} />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
