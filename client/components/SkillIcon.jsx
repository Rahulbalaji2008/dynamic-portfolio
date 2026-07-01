import { Atom, Brain, Braces, Code, Database, GitBranch, Server, Users, Zap } from 'lucide-react';

const icons = { Atom, Brain, Braces, Code, Database, GitBranch, Server, Users, Zap };

export default function SkillIcon({ name = 'Code', size = 20 }) {
  const Icon = icons[name] || Code;
  return <Icon size={size} />;
}
