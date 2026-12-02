import { useEffect, useState } from "react";
import { FiClock, FiDownload } from "react-icons/fi";

import { profile } from "../../data/profile";
import GlowButton from "./GlowButton";

export default function ResumeButton({ variant = "ghost" }) {
  const [status, setStatus] = useState("checking");

  // Checks if the PDF file really exists
  useEffect(() => {
    let cancelled = false;

    fetch(profile.resume.url, { method: "HEAD" })
      .then((response) => {
        const type = response.headers.get("content-type") || "";
        if (!cancelled) setStatus(response.ok && type.includes("pdf") ? "ready" : "missing");
      })
      .catch(() => {
        if (!cancelled) setStatus("missing");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (status === "ready") {
    return (
      <GlowButton variant={variant} href={profile.resume.url} download={profile.resume.fileName}>
        <FiDownload aria-hidden="true" />
        Download Resume
      </GlowButton>
    );
  }

  const checking = status === "checking";

  return (
    <GlowButton variant={variant} disabled title="Resume Coming Soon">
      {checking ? <FiDownload aria-hidden="true" /> : <FiClock aria-hidden="true" />}
      {checking ? "Download Resume" : "Resume Coming Soon"}
    </GlowButton>
  );
}