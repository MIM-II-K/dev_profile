import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Braces,
  Check,
  Copy,
  Database,
  Download,
  FileText,
  GraduationCap,
  Mail,
  Menu,
  Network,
  QrCode,
  Radio,
  Workflow,
  X,
  type LucideIcon,
} from "lucide-react";

/* Styles live in src/index.css (already imported by main.tsx in a Vite app). */


/* =========================================================
   CONTENT — edit this section to update the site and resume
   ========================================================= */

/* =========================================================
   All portfolio + resume content lives here.
   Edit this file to update the site and the resume together.
   ========================================================= */

const PROFILE = {
  name: "Injan Thada",
  initials: "IT",
  role: "Software Engineer",
  focus: "Backend & full-stack",
  location: "Butwal, Nepal",
  timeZone: "Asia/Kathmandu",
  // Add a phone number here if you want it on the resume, e.g. "+977 98XXXXXXXX"
  phone: "",
};

const LINKS = {
  github: "https://github.com/MIM-II-K",
  githubLabel: "github.com/MIM-II-K",
  linkedin: "https://linkedin.com/in/ennzaen",
  linkedinLabel: "linkedin.com/in/ennzaen",
  email: "ennzaen@gmail.com",
