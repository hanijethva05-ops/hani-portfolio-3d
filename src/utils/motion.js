const ease = [0.22, 1, 0.36, 1];

// Put this on a parent: its children appear one after another
export const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

// Put this on each child
export const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};