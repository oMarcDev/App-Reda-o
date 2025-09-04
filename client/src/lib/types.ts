export interface UserStats {
  essaysWritten: number;
  averageScore: number;
  studyStreak: number;
  level: string;
  xp: number;
}

export interface SkillProgress {
  tese: number;
  argumentacao: number;
  coesao: number;
  repertorio: number;
  intervencao: number;
}

export interface EssayFeedback {
  tese: number;
  argumentacao: number;
  coesao: number;
  repertorio: number;
  intervencao: number;
  comments: string[];
}
