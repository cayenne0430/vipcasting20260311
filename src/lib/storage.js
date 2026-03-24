import { supabase, isSupabaseConfigured } from './supabase'

// ============================================================
// STORAGE BUCKETS:
//   - avatars: profile pictures
//   - deliverables: delivery screenshots/files
//   - reports: report insight screenshots
//   - products: product images
//   - kyc: KYC documents (private)
// ============================================================

/**
 * Upload a file to Supabase Storage
 * @param {string} bucket - Storage bucket name
 * @param {string} path - File path within the bucket (e.g., "user-id/filename.jpg")
 * @param {File} file - The File object to upload
 * @param {object} options - Upload options
 * @returns {{ url: string|null, error: Error|null }}
 */
export async function uploadFile(bucket, path, file, options = {}) {
  if (!isSupabaseConfigured()) {
    return { url: null, error: new Error('Supabase not configured') }
  }

  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, {
      cacheControl: '3600',
      upsert: options.upsert || false,
      contentType: file.type,
    })

  if (error) return { url: null, error }

  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(data.path)

  return { url: urlData.publicUrl, error: null }
}

/**
 * Upload avatar image
 */
export async function uploadAvatar(userId, file) {
  const ext = file.name.split('.').pop()
  const path = `${userId}/avatar.${ext}`
  const result = await uploadFile('avatars', path, file, { upsert: true })

  if (result.url && !result.error) {
    // Update profile with new avatar URL
    await supabase
      .from('profiles')
      .update({ avatar_url: result.url })
      .eq('id', userId)
  }

  return result
}

/**
 * Upload deliverable file (screenshot/evidence)
 */
export async function uploadDeliverable(dealId, file) {
  const ext = file.name.split('.').pop()
  const timestamp = Date.now()
  const path = `${dealId}/${timestamp}.${ext}`
  return uploadFile('deliverables', path, file)
}

/**
 * Upload report insight screenshot
 */
export async function uploadReportScreenshot(dealId, file) {
  const ext = file.name.split('.').pop()
  const timestamp = Date.now()
  const path = `${dealId}/report_${timestamp}.${ext}`
  return uploadFile('reports', path, file)
}

/**
 * Upload product image
 */
export async function uploadProductImage(sellerId, file) {
  const ext = file.name.split('.').pop()
  const timestamp = Date.now()
  const path = `${sellerId}/${timestamp}.${ext}`
  return uploadFile('products', path, file)
}

/**
 * Upload KYC document (private bucket)
 */
export async function uploadKycDocument(userId, file) {
  const ext = file.name.split('.').pop()
  const timestamp = Date.now()
  const path = `${userId}/kyc_${timestamp}.${ext}`

  if (!isSupabaseConfigured()) {
    return { url: null, error: new Error('Supabase not configured') }
  }

  const { data, error } = await supabase.storage
    .from('kyc')
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    })

  if (error) return { url: null, error }

  // KYC is private - return signed URL
  const { data: urlData, error: urlError } = await supabase.storage
    .from('kyc')
    .createSignedUrl(data.path, 3600) // 1 hour expiry

  return { url: urlData?.signedUrl || null, error: urlError }
}

/**
 * Delete a file from storage
 */
export async function deleteFile(bucket, path) {
  if (!isSupabaseConfigured()) {
    return { error: new Error('Supabase not configured') }
  }

  const { error } = await supabase.storage
    .from(bucket)
    .remove([path])

  return { error }
}

/**
 * Create a hidden file input and trigger a file selection dialog
 * Returns a Promise that resolves with the selected File or null
 */
export function selectFile(accept = 'image/png,image/jpeg') {
  return new Promise((resolve) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = accept
    input.onchange = (e) => {
      const file = e.target.files?.[0] || null
      resolve(file)
    }
    input.click()
  })
}
