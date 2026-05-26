export interface ApiResponse<T> {
  status: string
  count: number
  data: T
}

export interface Councillor {
  id: number
  name: string
  ward: string
  role: string
  active: number
  for_votes: number
  against_votes: number
  absent_votes: number
  abstain_votes: number
  total_votes: number
  attendance_rate: number
}

export interface CouncillorProfile {
  councillor: {
    id: number
    name: string
    ward: string
    role: string
    active: number
  }
  stats: {
    for_votes: number
    against_votes: number
    absent_votes: number
    abstain_votes: number
    total_votes: number
    attendance_rate: number
    agreement_rate: number
  }
  votes: CouncillorVoteRecord[]
}

export interface CouncillorVoteRecord {
  id: number
  resolution_number: string
  resolution_id?: number
  item_title: string
  item_number?: string
  meeting_date: string
  meeting_type?: string
  motion_text?: string
  outcome: string
  vote: string
  voted_with_majority: 0 | 1
}

export interface Resolution {
  id: number
  resolution_number: string
  item_title: string
  item_number: string
  motion_text: string
  outcome: string
  for_count: number
  against_count: number
  absent_count?: number
  conflict_notes: string | null
  meeting_date: string
  meeting_id: number
  meeting_type: string
  mover_name: string
  mover_ward: string
  seconder_name: string
  total_votes: number
  summary?: string
  pdf_url?: string
  category?: string
  location?: string
}

export interface Vote {
  id: number
  councillor_id: number
  councillor_name: string
  ward: string
  role: string
  resolution_id: number
  resolution_number: string
  item_title: string
  meeting_date: string
  outcome: string
  vote: string
}

export interface TenderAward {
  id: number
  amount: number
  awarded_to: string
  currency: string
  description: string
  meeting_date: string
  meeting_id: number
  resolution_id: number
  tender_ref: string
}

export interface SpendingMention {
  id: number
  amount: number
  context: string
  currency: string
  meeting_date: string
  meeting_id: number
  resolution_id: number
}

export interface SpendingData {
  tender_awards: TenderAward[]
  spending_mentions: SpendingMention[]
}

export interface HealthData {
  db: string
  table_counts: {
    councillors: number
    meetings: number
    news_items: number
    resolutions: number
    spending_mentions: number
    tender_awards: number
    votes: number
  }
}

export interface NewsItem {
  id: number
  title: string
  url: string
  published_date?: string
  source?: string
}
