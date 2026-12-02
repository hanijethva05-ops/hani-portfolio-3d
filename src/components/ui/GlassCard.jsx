import styles from "./GlassCard.module.css";

export default function GlassCard({ as: Tag = "div", className = "", strong = false, children, ...rest }) {
  return (
    <Tag
      className={`glass ${strong ? "glass--strong" : ""} ${styles.card} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}