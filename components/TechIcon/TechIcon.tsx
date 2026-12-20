import type { Skill } from '@/content/skills';
import './tech-icon.css';

/* a technology logo in its real colour; its size comes from where it is used */
export default function TechIcon({ skill }: { skill: Skill }) {
  return <i className={`${skill.icon} colored tech-icon${skill.mono ? ' is-mono' : ''}`} aria-hidden="true"></i>;
}
