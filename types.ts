
import React from 'react';

export interface Prompt {
  name: string;
  prompt: string;
}

export interface Preset {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  prompts: Prompt[];
}

export interface Tone {
  value: string;
  label: string;
}

export interface Resolution {
  value: 'low' | 'medium' | 'high';
  label: string;
}
