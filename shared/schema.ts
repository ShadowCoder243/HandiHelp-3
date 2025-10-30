import { z } from "zod";

// Types d'utilisateurs
export type UserType = 'handicapped' | 'partner';
export type PartnerType = 'association' | 'entreprise' | 'particulier' | 'institution';
export type NeedStatus = 'pending' | 'in_progress' | 'fulfilled';
export type Urgency = 'low' | 'medium' | 'high' | 'critical';
export type NeedType = 'financial' | 'material' | 'volunteer';
export type TransactionStatus = 'pending' | 'success' | 'failed';
export type TransactionType = 'donation' | 'receipt' | 'transfer';
export type NFTRarity = 'common' | 'rare' | 'epic' | 'legendary';

// Schémas Zod pour validation
export const userSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  password: z.string().min(6),
  userType: z.enum(['handicapped', 'partner']),
  partnerType: z.enum(['association', 'entreprise', 'particulier', 'institution']).optional(),
  name: z.string().min(2),
  phone: z.string().optional(),
  location: z.string().optional(),
  profileImage: z.string().optional(),
  hbarBalance: z.number().default(0),
  trustScore: z.number().min(0).max(100).default(0),
  createdAt: z.string(),
});

export const insertUserSchema = userSchema.omit({ id: true, hbarBalance: true, trustScore: true, createdAt: true });

export const needSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: z.string().min(5),
  description: z.string().min(10),
  needType: z.enum(['financial', 'material', 'volunteer']),
  amountNeeded: z.number().positive(),
  amountRaised: z.number().default(0),
  currency: z.string().default('EUR'),
  status: z.enum(['pending', 'in_progress', 'fulfilled']),
  urgency: z.enum(['low', 'medium', 'high', 'critical']),
  location: z.string(),
  images: z.array(z.string()).optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const insertNeedSchema = needSchema.omit({ id: true, amountRaised: true, status: true, createdAt: true, updatedAt: true });

export const donationSchema = z.object({
  id: z.string(),
  fromUserId: z.string(),
  toUserId: z.string(),
  needId: z.string(),
  amount: z.number().positive(),
  currency: z.string().default('EUR'),
  message: z.string().optional(),
  transactionId: z.string(),
  status: z.enum(['pending', 'success', 'failed']),
  createdAt: z.string(),
});

export const insertDonationSchema = donationSchema.omit({ id: true, transactionId: true, status: true, createdAt: true });

export const nftSchema = z.object({
  id: z.string(),
  tokenId: z.string(),
  ownerId: z.string(),
  name: z.string(),
  description: z.string(),
  image: z.string(),
  rarity: z.enum(['common', 'rare', 'epic', 'legendary']),
  attributes: z.array(z.object({
    trait_type: z.string(),
    value: z.union([z.string(), z.number()]),
  })),
  mintedAt: z.string(),
});

export const transactionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  type: z.enum(['donation', 'receipt', 'transfer']),
  amount: z.number(),
  currency: z.string().default('HBAR'),
  counterparty: z.string(),
  status: z.enum(['pending', 'success', 'failed']),
  hederaTransactionId: z.string().optional(),
  createdAt: z.string(),
});

export const messageSchema = z.object({
  id: z.string(),
  fromUserId: z.string(),
  toUserId: z.string(),
  content: z.string(),
  read: z.boolean().default(false),
  attachments: z.array(z.string()).optional(),
  createdAt: z.string(),
});

export const insertMessageSchema = messageSchema.omit({ id: true, read: true, createdAt: true });

// Types TypeScript
export type User = z.infer<typeof userSchema>;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type Need = z.infer<typeof needSchema>;
export type InsertNeed = z.infer<typeof insertNeedSchema>;
export type Donation = z.infer<typeof donationSchema>;
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type NFT = z.infer<typeof nftSchema>;
export type Transaction = z.infer<typeof transactionSchema>;
export type Message = z.infer<typeof messageSchema>;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

// Stats pour la page d'accueil
export interface HomeStats {
  totalUsersHelped: number;
  totalDonationsAmount: number;
  fulfillmentRate: number;
  activeNeeds: number;
}
