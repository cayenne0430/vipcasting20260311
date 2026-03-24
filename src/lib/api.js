import { supabase, isSupabaseConfigured } from './supabase'

// ============================================================
// PROFILES
// ============================================================

export async function getProfile(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*, ranking_scores(*)')
    .eq('id', userId)
    .single()
  return { data, error }
}

export async function searchProfiles({
  query,
  gender,
  ageMin,
  ageMax,
  platforms,
  followersMin,
  followersMax,
  engagementMin,
  priceMin,
  priceMax,
  location,
  genres,
  verified,
  hasVipBadge,
  sortBy = 'ranking',
  page = 1,
  limit = 20,
}) {
  let q = supabase
    .from('profiles')
    .select(`
      *,
      products(*),
      ranking_scores(base_score, manual_score),
      reviews:reviews!reviewee_id(rating)
    `, { count: 'exact' })
    .in('role', ['seller', 'both'])
    .eq('status', 'active')
    .eq('visibility', 'public')

  if (query) {
    q = q.or(`display_name.ilike.%${query}%,handle.ilike.%${query}%,bio.ilike.%${query}%`)
  }
  if (gender) q = q.eq('gender', gender)
  if (ageMin) q = q.gte('age', ageMin)
  if (ageMax) q = q.lte('age', ageMax)
  if (location) q = q.eq('location', location)
  if (genres?.length) q = q.overlaps('genres', genres)
  if (verified) q = q.eq('verified_badge', true)
  if (hasVipBadge) q = q.eq('vip_badge', true)

  // Pagination
  const from = (page - 1) * limit
  q = q.range(from, from + limit - 1)

  // Sort
  switch (sortBy) {
    case 'followers':
      q = q.order('created_at', { ascending: false })
      break
    case 'rating':
      q = q.order('avg_rating', { ascending: false })
      break
    case 'deals':
      q = q.order('total_deals', { ascending: false })
      break
    default:
      q = q.order('created_at', { ascending: false })
  }

  const { data, error, count } = await q
  return { data, error, count }
}

// ============================================================
// PRODUCTS
// ============================================================

export async function getProducts(sellerId) {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('seller_id', sellerId)
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function createProduct(product) {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .single()
  return { data, error }
}

export async function updateProduct(id, updates) {
  const { data, error } = await supabase
    .from('products')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

export async function deleteProduct(id) {
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
  return { error }
}

// ============================================================
// PROJECTS
// ============================================================

export async function getProjects({ buyerId, status, type, page = 1, limit = 20 }) {
  let q = supabase
    .from('projects')
    .select('*, profiles!buyer_id(display_name, company_name, avatar_url)', { count: 'exact' })

  if (buyerId) q = q.eq('buyer_id', buyerId)
  if (status) q = q.eq('status', status)
  if (type) q = q.eq('type', type)

  const from = (page - 1) * limit
  q = q.range(from, from + limit - 1)
    .order('created_at', { ascending: false })

  const { data, error, count } = await q
  return { data, error, count }
}

export async function getProject(id) {
  const { data, error } = await supabase
    .from('projects')
    .select(`
      *,
      profiles!buyer_id(display_name, company_name, avatar_url),
      applications(*, profiles!seller_id(display_name, handle, avatar_url, platforms, genres, avg_rating, total_deals))
    `)
    .eq('id', id)
    .single()
  return { data, error }
}

export async function createProject(project) {
  const { data, error } = await supabase
    .from('projects')
    .insert(project)
    .select()
    .single()
  return { data, error }
}

export async function updateProject(id, updates) {
  const { data, error } = await supabase
    .from('projects')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

// ============================================================
// APPLICATIONS
// ============================================================

export async function getApplications(projectId) {
  const { data, error } = await supabase
    .from('applications')
    .select(`
      *,
      profiles!seller_id(display_name, handle, avatar_url, platforms, genres, avg_rating, total_deals, followers)
    `)
    .eq('project_id', projectId)
    .order('applied_at', { ascending: false })
  return { data, error }
}

export async function createApplication({ projectId, sellerId, note, proposedPrice }) {
  const { data, error } = await supabase
    .from('applications')
    .insert({
      project_id: projectId,
      seller_id: sellerId,
      note,
      proposed_price: proposedPrice,
    })
    .select()
    .single()
  return { data, error }
}

export async function updateApplicationStatus(id, status) {
  const { data, error } = await supabase
    .from('applications')
    .update({ status })
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

// ============================================================
// DEALS
// ============================================================

export async function getDeals({ userId, role, status, page = 1, limit = 20 }) {
  let q = supabase
    .from('deals')
    .select(`
      *,
      buyer:profiles!buyer_id(display_name, company_name, avatar_url),
      seller:profiles!seller_id(display_name, handle, avatar_url),
      project:projects(title),
      product:products(name, platform)
    `, { count: 'exact' })

  if (role === 'buyer') q = q.eq('buyer_id', userId)
  else if (role === 'seller') q = q.eq('seller_id', userId)
  if (status) q = q.eq('status', status)

  const from = (page - 1) * limit
  q = q.range(from, from + limit - 1)
    .order('created_at', { ascending: false })

  const { data, error, count } = await q
  return { data, error, count }
}

export async function getDeal(id) {
  const { data, error } = await supabase
    .from('deals')
    .select(`
      *,
      buyer:profiles!buyer_id(display_name, company_name, avatar_url, email),
      seller:profiles!seller_id(display_name, handle, avatar_url, email),
      project:projects(title, description, pr_notes, ng_notes),
      product:products(name, platform, type),
      deliverables(*, order by created_at desc),
      reports(*)
    `)
    .eq('id', id)
    .single()
  return { data, error }
}

export async function createDeal(deal) {
  const { data, error } = await supabase
    .from('deals')
    .insert(deal)
    .select()
    .single()
  return { data, error }
}

export async function updateDealStatus(id, status, extras = {}) {
  const { data, error } = await supabase
    .from('deals')
    .update({ status, ...extras })
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

// ============================================================
// DELIVERABLES
// ============================================================

export async function createDeliverable(deliverable) {
  const { data, error } = await supabase
    .from('deliverables')
    .insert(deliverable)
    .select()
    .single()
  return { data, error }
}

export async function updateDeliverable(id, updates) {
  const { data, error } = await supabase
    .from('deliverables')
    .update(updates)
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

// ============================================================
// CHAT
// ============================================================

export async function getChatRoom(dealId) {
  const { data, error } = await supabase
    .from('chat_rooms')
    .select('*')
    .eq('deal_id', dealId)
    .single()
  return { data, error }
}

export async function getOrCreateChatRoom({ dealId, buyerId, sellerId, type = 'deal' }) {
  // Try to get existing room
  if (dealId) {
    const { data } = await supabase
      .from('chat_rooms')
      .select('*')
      .eq('deal_id', dealId)
      .single()
    if (data) return { data, error: null }
  }

  // Create new room
  const { data, error } = await supabase
    .from('chat_rooms')
    .insert({ deal_id: dealId, buyer_id: buyerId, seller_id: sellerId, type })
    .select()
    .single()
  return { data, error }
}

export async function getChatMessages(roomId) {
  const { data, error } = await supabase
    .from('chat_messages')
    .select('*, profiles!sender_id(display_name, avatar_url)')
    .eq('room_id', roomId)
    .order('created_at', { ascending: true })
  return { data, error }
}

export async function sendChatMessage({ roomId, senderId, content }) {
  // Anti-jump: mask external contact info
  const masked = maskExternalLinks(content)

  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      room_id: roomId,
      sender_id: senderId,
      content: masked.text,
      content_masked: masked.hadLinks ? content : null,
      links_detected: masked.hadLinks,
    })
    .select('*, profiles!sender_id(display_name, avatar_url)')
    .single()
  return { data, error }
}

export function subscribeToChatMessages(roomId, callback) {
  return supabase
    .channel(`chat:${roomId}`)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'chat_messages', filter: `room_id=eq.${roomId}` },
      (payload) => callback(payload.new)
    )
    .subscribe()
}

// Anti-jump link masking
function maskExternalLinks(text) {
  const patterns = [
    /(?:LINE|ライン|らいん)\s*(?:ID|[iI][dD]|アイディ)[:\s]*\S+/gi,
    /(?:@[\w.]+\s*(?:LINE|ライン))/gi,
    /(?:https?:\/\/)?(?:line\.me|lin\.ee)\/\S+/gi,
    /\b\d{3}[-.]?\d{4}[-.]?\d{4}\b/g,  // Phone numbers
    /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,  // Email
  ]

  let masked = text
  let hadLinks = false

  for (const pattern of patterns) {
    if (pattern.test(masked)) {
      hadLinks = true
      masked = masked.replace(pattern, '【外部連絡先が検出されました】')
    }
  }

  return { text: masked, hadLinks }
}

// ============================================================
// REVIEWS
// ============================================================

export async function getReviews(userId) {
  const { data, error } = await supabase
    .from('reviews')
    .select('*, profiles!reviewer_id(display_name, avatar_url)')
    .eq('reviewee_id', userId)
    .neq('appeal_status', 'removed')
    .order('created_at', { ascending: false })
  return { data, error }
}

export async function createReview(review) {
  const { data, error } = await supabase
    .from('reviews')
    .insert(review)
    .select()
    .single()
  return { data, error }
}

// ============================================================
// NOTIFICATIONS
// ============================================================

export async function getNotifications(userId, { unreadOnly = false, limit = 50 } = {}) {
  let q = supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit)

  if (unreadOnly) q = q.eq('read', false)

  const { data, error } = await q
  return { data, error }
}

export async function markNotificationRead(id) {
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('id', id)
  return { error }
}

export async function markAllNotificationsRead(userId) {
  const { error } = await supabase
    .from('notifications')
    .update({ read: true })
    .eq('user_id', userId)
    .eq('read', false)
  return { error }
}

export function subscribeToNotifications(userId, callback) {
  return supabase
    .channel(`notifications:${userId}`)
    .on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${userId}` },
      (payload) => callback(payload.new)
    )
    .subscribe()
}

// ============================================================
// EVENTS / SCHEDULE
// ============================================================

export async function getEvents(userId, { month, year } = {}) {
  let q = supabase
    .from('events')
    .select('*')
    .eq('user_id', userId)
    .order('date', { ascending: true })

  if (month && year) {
    const start = `${year}-${String(month).padStart(2, '0')}-01`
    const end = `${year}-${String(month + 1).padStart(2, '0')}-01`
    q = q.gte('date', start).lt('date', end)
  }

  const { data, error } = await q
  return { data, error }
}

export async function createEvent(event) {
  const { data, error } = await supabase
    .from('events')
    .insert(event)
    .select()
    .single()
  return { data, error }
}

export async function deleteEvent(id) {
  const { error } = await supabase
    .from('events')
    .delete()
    .eq('id', id)
  return { error }
}

// ============================================================
// PAYOUTS
// ============================================================

export async function getPayouts(sellerId) {
  const { data, error } = await supabase
    .from('payouts')
    .select('*')
    .eq('seller_id', sellerId)
    .order('requested_at', { ascending: false })
  return { data, error }
}

// ============================================================
// ADMIN API
// ============================================================

export const admin = {
  async getUsers({ search, type, status, page = 1, limit = 20 }) {
    let q = supabase
      .from('profiles')
      .select('*, ranking_scores(*)', { count: 'exact' })

    if (search) {
      q = q.or(`display_name.ilike.%${search}%,email.ilike.%${search}%,handle.ilike.%${search}%`)
    }
    if (type === 'buyer') q = q.in('role', ['buyer', 'both'])
    if (type === 'seller') q = q.in('role', ['seller', 'both'])
    if (status) q = q.eq('status', status)

    const from = (page - 1) * limit
    q = q.range(from, from + limit - 1)
      .order('created_at', { ascending: false })

    const { data, error, count } = await q
    return { data, error, count }
  },

  async updateUser(id, updates) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  async getAllDeals({ status, page = 1, limit = 20 }) {
    let q = supabase
      .from('deals')
      .select(`
        *,
        buyer:profiles!buyer_id(display_name, company_name),
        seller:profiles!seller_id(display_name, handle)
      `, { count: 'exact' })

    if (status) q = q.eq('status', status)

    const from = (page - 1) * limit
    q = q.range(from, from + limit - 1)
      .order('created_at', { ascending: false })

    const { data, error, count } = await q
    return { data, error, count }
  },

  async getBadgeRequests({ status } = {}) {
    let q = supabase
      .from('badge_requests')
      .select('*, profiles!user_id(display_name, handle, avatar_url)')
      .order('created_at', { ascending: false })

    if (status) q = q.eq('status', status)

    const { data, error } = await q
    return { data, error }
  },

  async updateBadgeRequest(id, updates) {
    const { data, error } = await supabase
      .from('badge_requests')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    return { data, error }
  },

  async getAuditLogs({ operationType, actorId, from: dateFrom, to: dateTo, page = 1, limit = 50 }) {
    let q = supabase
      .from('audit_logs')
      .select('*, profiles!actor_id(display_name)', { count: 'exact' })

    if (operationType) q = q.eq('operation_type', operationType)
    if (actorId) q = q.eq('actor_id', actorId)
    if (dateFrom) q = q.gte('created_at', dateFrom)
    if (dateTo) q = q.lte('created_at', dateTo)

    const from = (page - 1) * limit
    q = q.range(from, from + limit - 1)
      .order('created_at', { ascending: false })

    const { data, error, count } = await q
    return { data, error, count }
  },

  async createAuditLog(log) {
    const { data, error } = await supabase
      .from('audit_logs')
      .insert(log)
      .select()
      .single()
    return { data, error }
  },

  async getRankingScores() {
    const { data, error } = await supabase
      .from('ranking_scores')
      .select('*, profiles!user_id(display_name, handle, avatar_url, platforms, verified_badge, kyc_status, visibility)')
      .order('base_score', { ascending: false })
    return { data, error }
  },

  async updateRankingScore(userId, { manualScore, reason, updatedBy }) {
    const { data, error } = await supabase
      .from('ranking_scores')
      .upsert({
        user_id: userId,
        manual_score: manualScore,
        reason,
        updated_by: updatedBy,
        updated_at: new Date().toISOString(),
      })
      .select()
      .single()
    return { data, error }
  },
}
