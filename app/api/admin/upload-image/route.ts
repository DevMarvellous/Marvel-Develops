import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import fs from 'fs'
import path from 'path'
import { verifyAdminSession } from '@/lib/server/admin-auth'

export const dynamic = 'force-dynamic'

const ALLOWED_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'image/jpg',
]

const ALLOWED_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.webp', '.svg']
const MAX_FILE_SIZE = 10 * 1024 * 1024 // 10MB limit

export async function POST(req: NextRequest) {
  try {
    // 1. Strict Authentication Check (Fails closed)
    const cookieStore = await cookies()
    const session = cookieStore.get('admin-session')

    if (!session || !verifyAdminSession(session.value)) {
      return NextResponse.json({ ok: false, error: 'Unauthorized: Admin login required' }, { status: 401 })
    }

    // 2. Parse form data
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const folder = (formData.get('folder') as string) || 'blog'
    const customName = (formData.get('customName') as string) || ''

    if (!file) {
      return NextResponse.json({ ok: false, error: 'No file provided' }, { status: 400 })
    }

    // 3. File size check
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { ok: false, error: 'File size exceeds 10MB limit' },
        { status: 400 }
      )
    }

    // 4. Validate folder target strictly to avoid path traversal
    const allowedFolders = ['blog', 'news', 'work']
    const safeFolder = allowedFolders.includes(folder) ? folder : 'blog'

    // 5. Validate MIME type
    if (!ALLOWED_MIME_TYPES.includes(file.type.toLowerCase())) {
      return NextResponse.json(
        { ok: false, error: 'Invalid file format. Allowed: PNG, JPG, JPEG, WEBP, SVG' },
        { status: 400 }
      )
    }

    // 6. Strict filename sanitization (Prevent directory traversal like ../../)
    let rawBaseName = path.basename(file.name)
    if (customName.trim()) {
      rawBaseName = path.basename(customName.trim())
    }

    let ext = path.extname(rawBaseName).toLowerCase()
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      ext = file.name.endsWith('.png') ? '.png' : '.jpg'
    }

    const nameWithoutExt = rawBaseName.replace(/\.[^/.]+$/, '').toLowerCase().replace(/[^a-z0-9_-]/g, '-')
    const safeFileName = `${nameWithoutExt || 'uploaded-image'}${ext}`

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)

    const targetDir = path.join(process.cwd(), 'public', safeFolder)
    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true })
    }

    const targetPath = path.join(targetDir, safeFileName)
    fs.writeFileSync(targetPath, buffer)

    const publicUrl = `/${safeFolder}/${safeFileName}`

    return NextResponse.json({
      ok: true,
      url: publicUrl,
      fileName: safeFileName,
      size: buffer.length,
    })
  } catch (err: any) {
    console.error('Error in upload-image route:', err)
    return NextResponse.json(
      { ok: false, error: 'Internal server error processing file upload' },
      { status: 500 }
    )
  }
}
