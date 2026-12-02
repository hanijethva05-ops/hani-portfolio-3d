import {
  FaChartBar,
  FaChartLine,
  FaCode,
  FaDatabase,
  FaFileExcel,
  FaJava,
  FaLaravel,
  FaMicrosoft,
  FaNodeJs,
  FaPhp,
  FaPython,
  FaReact,
} from "react-icons/fa";
import { SiCplusplus, SiMysql } from "react-icons/si";

const skillIcons = {
  sql: FaDatabase,
  mysql: SiMysql,
  excel: FaFileExcel,
  python: FaPython,
  analytics: FaChartLine,
  powerbi: FaChartBar,
  php: FaPhp,
  java: FaJava,
  cpp: SiCplusplus,
  laravel: FaLaravel,
  nodejs: FaNodeJs,
  react: FaReact,
  office: FaMicrosoft,
};

// If an icon word is not found, a simple code icon is used instead
export function getSkillIcon(name) {
  return skillIcons[name] || FaCode;
}