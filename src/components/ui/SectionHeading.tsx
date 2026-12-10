import { motion } from 'motion/react';

type Props = {
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
  align?: 'left' | 'center';
};

export function SectionHeading({ label, title, intro, dark = true, align = 'left' }: Props) {
  const alignClass = align === 'center' ? 'items-center text-center' : 'items-start';
  const introColor = dark ? 'text-[#AEB4C2]' : 'text-[#5A5F6B]';
  const titleColor = dark ? 'text-[#F4F3EF]' : 'text-[#101114]';
  const ease = [0.22, 1, 0.36, 1] as const;

  const wrap = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.02 } },
  };
  const item = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <motion.div
      className={`flex flex-col ${alignClass} mb-14 md:mb-20`}
      variants={wrap}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
    >
      <motion.span className="section-label" variants={item}>
        {label}
      </motion.span>
      <motion.h2 className={`section-heading ${titleColor}`} variants={item}>
        {title}
      </motion.h2>
      {intro ? (
        <motion.p
          className={`mt-6 max-w-2xl text-base md:text-lg leading-relaxed ${introColor} ${align === 'center' ? 'mx-auto' : ''}`}
          variants={item}
        >
          {intro}
        </motion.p>
      ) : null}
    </motion.div>
  );
}
