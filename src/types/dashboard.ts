export type RangeType = 'day' | 'week' | 'month' | 'custom';

export interface DashboardQueryParams {
  range: RangeType;
  from?: string; // ISO date YYYY-MM-DD
  to?: string;   // ISO date YYYY-MM-DD
  page: number;
  limit: number;
}

export interface DashboardMeta {
  range: RangeType;
  from: string;
  to: string;
}

export interface DashboardTotals {
  totalUsers: number;
  verifiedUsers: number;
  unverifiedUsers: number;
  rangeSignups: number;
}

export interface SignupByDay {
  date: string; // ISO datetime string
  count: string; // API returns as string
}

export interface SignupByCountry {
  country: string | null; // Can be null
  count: string; // API returns as string
}

export interface DashboardCharts {
  signupsByDay: SignupByDay[];
  signupsByCountry: SignupByCountry[];
}

export interface RecentSignup {
  id: string;
  email: string;
  country: string | null; // Can be null
  isEmailVerified: boolean;
  createdAt: string; // ISO datetime
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface RecentSignupsData {
  data: RecentSignup[];
  pagination: PaginationInfo;
}

export interface DashboardResponse {
  meta: DashboardMeta;
  totals: DashboardTotals;
  charts: DashboardCharts;
  recentSignups: RecentSignupsData;
}