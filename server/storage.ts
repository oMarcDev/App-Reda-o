import { type User, type InsertUser, type Essay, type InsertEssay, type Achievement, type UserAchievement, type Topic } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  
  // Essay operations
  getEssaysByUserId(userId: string): Promise<Essay[]>;
  getEssay(id: string): Promise<Essay | undefined>;
  createEssay(essay: InsertEssay): Promise<Essay>;
  updateEssay(id: string, updates: Partial<Essay>): Promise<Essay | undefined>;
  deleteEssay(id: string): Promise<boolean>;
  
  // Achievement operations
  getAchievements(): Promise<Achievement[]>;
  getUserAchievements(userId: string): Promise<UserAchievement[]>;
  unlockAchievement(userId: string, achievementId: string): Promise<UserAchievement>;
  
  // Topic operations
  getTopics(): Promise<Topic[]>;
  getTopicsByCategory(category: string): Promise<Topic[]>;
  getHotTopics(): Promise<Topic[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private essays: Map<string, Essay>;
  private achievements: Map<string, Achievement>;
  private userAchievements: Map<string, UserAchievement>;
  private topics: Map<string, Topic>;

  constructor() {
    this.users = new Map();
    this.essays = new Map();
    this.achievements = new Map();
    this.userAchievements = new Map();
    this.topics = new Map();
    
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Default achievements
    const defaultAchievements: Achievement[] = [
      {
        id: randomUUID(),
        name: "Primeira Redação",
        description: "Escreva sua primeira redação",
        icon: "fas fa-medal",
        category: "writing",
        requirement: 1,
      },
      {
        id: randomUUID(),
        name: "Streak 7 Dias",
        description: "Estude por 7 dias consecutivos",
        icon: "fas fa-fire",
        category: "streak",
        requirement: 7,
      },
      {
        id: randomUUID(),
        name: "Nota 900+",
        description: "Alcance uma nota acima de 900 pontos",
        icon: "fas fa-crown",
        category: "score",
        requirement: 900,
      },
    ];

    defaultAchievements.forEach(achievement => {
      this.achievements.set(achievement.id, achievement);
    });

    // Default topics
    const defaultTopics: Topic[] = [
      {
        id: randomUUID(),
        title: "Inteligência Artificial na Educação",
        description: "Oportunidades e desafios da IA no ambiente escolar",
        category: "Tecnologia",
        difficulty: "medium",
        isHot: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Saúde Mental dos Jovens",
        description: "Desafios psicológicos na era digital",
        category: "Sociedade",
        difficulty: "medium",
        isHot: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "Sustentabilidade Urbana",
        description: "Desafios ambientais nas grandes metrópoles",
        category: "Meio Ambiente",
        difficulty: "hard",
        isHot: false,
        createdAt: new Date(),
      },
    ];

    defaultTopics.forEach(topic => {
      this.topics.set(topic.id, topic);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      level: "Iniciante",
      xp: 0,
      studyStreak: 0,
      lastStudyDate: null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...updates };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  async getEssaysByUserId(userId: string): Promise<Essay[]> {
    return Array.from(this.essays.values()).filter(essay => essay.userId === userId);
  }

  async getEssay(id: string): Promise<Essay | undefined> {
    return this.essays.get(id);
  }

  async createEssay(insertEssay: InsertEssay): Promise<Essay> {
    const id = randomUUID();
    const essay: Essay = {
      ...insertEssay,
      id,
      score: insertEssay.score || null,
      feedback: insertEssay.feedback || null,
      isDraft: insertEssay.isDraft ?? true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.essays.set(id, essay);
    return essay;
  }

  async updateEssay(id: string, updates: Partial<Essay>): Promise<Essay | undefined> {
    const essay = this.essays.get(id);
    if (!essay) return undefined;
    
    const updatedEssay = { ...essay, ...updates, updatedAt: new Date() };
    this.essays.set(id, updatedEssay);
    return updatedEssay;
  }

  async deleteEssay(id: string): Promise<boolean> {
    return this.essays.delete(id);
  }

  async getAchievements(): Promise<Achievement[]> {
    return Array.from(this.achievements.values());
  }

  async getUserAchievements(userId: string): Promise<UserAchievement[]> {
    return Array.from(this.userAchievements.values()).filter(ua => ua.userId === userId);
  }

  async unlockAchievement(userId: string, achievementId: string): Promise<UserAchievement> {
    const id = randomUUID();
    const userAchievement: UserAchievement = {
      id,
      userId,
      achievementId,
      unlockedAt: new Date(),
    };
    this.userAchievements.set(id, userAchievement);
    return userAchievement;
  }

  async getTopics(): Promise<Topic[]> {
    return Array.from(this.topics.values());
  }

  async getTopicsByCategory(category: string): Promise<Topic[]> {
    return Array.from(this.topics.values()).filter(topic => topic.category === category);
  }

  async getHotTopics(): Promise<Topic[]> {
    return Array.from(this.topics.values()).filter(topic => topic.isHot);
  }
}

export const storage = new MemStorage();
