import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function getContacts(userId: string) {
  const { data, error } = await supabase
    .from('contacts').select('*').eq('user_id', userId).eq('is_active', true)
  if (error) throw error
  return data
}

export async function addContact(userId: string, contact: { name: string; phone: string; relationship?: string }) {
  const { data, error } = await supabase
    .from('contacts').insert({ user_id: userId, ...contact }).select().single()
  if (error) throw error
  return data
}

export async function deleteContact(id: string) {
  const { error } = await supabase.from('contacts').update({ is_active: false }).eq('id', id)
  if (error) throw error
}

export async function triggerSOS(userId: string, lat?: number, lng?: number) {
  const { data, error } = await supabase
    .from('sos_alerts').insert({ user_id: userId, latitude: lat, longitude: lng, status: 'active' }).select().single()
  if (error) throw error
  return data
}

export async function startLocationSession(userId: string) {
  const { data, error } = await supabase
    .from('location_sessions').insert({ user_id: userId, is_active: true }).select().single()
  if (error) throw error
  return data
}

export async function updateLocation(sessionId: string, lat: number, lng: number) {
  const { error } = await supabase
    .from('location_sessions').update({ latitude: lat, longitude: lng, last_updated: new Date().toISOString() }).eq('id', sessionId)
  if (error) throw error
}

export async function createCheckin(userId: string, minutesFromNow: number, destination?: string) {
  const expectedAt = new Date(Date.now() + minutesFromNow * 60 * 1000).toISOString()
  const { data, error } = await supabase
    .from('checkins').insert({ user_id: userId, expected_checkin_at: expectedAt, destination, status: 'pending' }).select().single()
  if (error) throw error
  return data
}

export async function completeCheckin(id: string) {
  const { error } = await supabase
    .from('checkins').update({ checked_in_at: new Date().toISOString(), status: 'checked_in' }).eq('id', id)
  if (error) throw error
}
