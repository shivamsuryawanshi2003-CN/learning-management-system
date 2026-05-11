import { motion } from "framer-motion";
import { Compass, Users, Award, Star } from "lucide-react";

import { stats } from "../../data/stats";
import SectionShell from "../ui/SectionShell";
import Container from "../ui/Container";
import CountUp from "../ui/CountUp";

const ICONS = {
  Compass,
  Users,
  Award,
  Star,
};

function StatItem({ value, suffix, decimals, label, icon, delay = 0 }) {
  const Icon = ICONS[icon] || Users;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="
        flex flex-col items-center justify-center
        px-4 py-3 sm:px-6 sm:py-4
        text-center
      "
    >
      <Icon
        size={35}
        className="text-primary"
        strokeWidth={1.75}
        aria-hidden
      />

      <div className="mt-2 font-display text-[28px] font-normal leading-none tracking-tight text-text sm:text-[34px]">
        <CountUp
          end={value}
          duration={1.6}
          decimals={decimals || 0}
          delay={delay}
        />
        {suffix ? <span>{suffix}</span> : null}
      </div>

      <div className="mt-2 text-[13px] font-medium text-muted">{label}</div>
    </motion.div>
  );
}

export default function Stats() {
  return (
    <SectionShell size="sm">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="
            mx-auto max-w-5xl
            rounded-3xl
            border border-border/80
            bg-elevated
            shadow-[var(--shadow-card)]
            px-2 py-4 sm:px-4 sm:py-6
          "
        >
          <div
            className="
              grid grid-cols-2 sm:grid-cols-4
              divide-y divide-border/70
              sm:divide-y-0 sm:divide-x
            "
          >
            {stats.map((s, i) => (
              <StatItem
                key={s.label}
                value={s.value}
                suffix={s.suffix}
                decimals={s.decimals || 0}
                label={s.label}
                icon={s.icon}
                delay={i * 0.08}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </SectionShell>
  );
}
