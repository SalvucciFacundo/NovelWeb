export interface MonetizationStats {
  totalEarnings: number;
  monthlyEarnings: number;
  pendingPayments: number;
  totalSubscribers: number;
  activeSubscribers: number;
  averageRevenuePerUser: number;
}

export interface PaymentHistory {
  id: string;
  date: Date;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  method: 'stripe' | 'mercadopago';
  description: string;
}

export interface NovelPricing {
  novelId: string;
  pricingModel: 'free' | 'chapter' | 'subscription' | 'hybrid';
  chapterPrice?: number;
  subscriptionTiers?: SubscriptionTier[];
}

export interface SubscriptionTier {
  id: string;
  name: string;
  price: number;
  benefits: string[];
  color: string;
}

export interface TokenWallet {
  userId: string;
  balance: number;
  transactions: TokenTransaction[];
}

export interface TokenTransaction {
  id: string;
  type: 'purchase' | 'spend' | 'earn' | 'refund';
  amount: number;
  date: Date;
  description: string;
}

export interface MonetizationSettings {
  authorId: string;
  isEnabled: boolean;
  paymentMethod: 'stripe' | 'mercadopago';
  accountId?: string;
  termsAccepted: boolean;
  termsAcceptedDate?: Date;
}
