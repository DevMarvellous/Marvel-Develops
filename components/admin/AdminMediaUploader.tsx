'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import {
  UploadCloud,
  CheckCircle2,
  Copy,
  Image as ImageIcon,
  Loader2,
  ExternalLink,
  FolderOpen,
} from 'lucide-react'
import { toast } from 'sonner'

export function AdminMediaUploader() {
  const [file, setFile] = useState<File | null>(null)
  const [folder, setFolder] = useState<'blog' | 'news' | 'work'>('blog')
  const [customName, setCustomName] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0]
      setFile(selected)
      setUploadedUrl(null)
    }
  }

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!file) {
      toast.error('Please select an image file first')
      return
    }

    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('folder', folder)
      if (customName.trim()) {
        formData.append('customName', customName.trim())
      }

      const res = await fetch('/api/admin/upload-image', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Failed to upload image')
      }

      setUploadedUrl(data.url)
      toast.success('Image uploaded successfully!', {
        description: `Saved to ${data.url}`,
      })

      // Reset file input
      setFile(null)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    } catch (err: any) {
      toast.error('Upload failed', {
        description: err.message || 'Could not save the image.',
      })
    } finally {
      setIsUploading(false)
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Path copied to clipboard!', {
      description: text,
    })
  }

  return (
    <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b border-border pb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-royal-blue-soft text-royal-blue">
          <UploadCloud className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-display text-base font-bold text-navy-deep">
            Media &amp; Cover Image Uploader
          </h3>
          <p className="font-sans text-xs text-text-muted">
            Upload images directly into your public directories for blogs, news, and case studies.
          </p>
        </div>
      </div>

      <form onSubmit={handleUpload} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Target Folder Selector */}
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-deep mb-1.5">
              Target Destination
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setFolder('blog')
                  setCustomName('')
                }}
                className={`rounded-xl px-3 py-2 text-xs font-semibold font-mono transition-all border ${
                  folder === 'blog'
                    ? 'border-royal-blue bg-royal-blue/10 text-royal-blue'
                    : 'border-border bg-gray-white text-text-muted hover:bg-white'
                }`}
              >
                /public/blog
              </button>
              <button
                type="button"
                onClick={() => {
                  setFolder('news')
                  setCustomName('')
                }}
                className={`rounded-xl px-3 py-2 text-xs font-semibold font-mono transition-all border ${
                  folder === 'news'
                    ? 'border-royal-blue bg-royal-blue/10 text-royal-blue'
                    : 'border-border bg-gray-white text-text-muted hover:bg-white'
                }`}
              >
                /public/news
              </button>
              <button
                type="button"
                onClick={() => {
                  setFolder('work')
                  setCustomName('n8n-automation.png')
                }}
                className={`rounded-xl px-3 py-2 text-xs font-semibold font-mono transition-all border ${
                  folder === 'work'
                    ? 'border-royal-blue bg-royal-blue/10 text-royal-blue'
                    : 'border-border bg-gray-white text-text-muted hover:bg-white'
                }`}
              >
                /public/work
              </button>
            </div>
            {folder === 'work' && (
              <p className="mt-1 font-sans text-[11px] text-royal-blue">
                💡 Tip: Upload your n8n screenshot here as <strong>n8n-automation.png</strong> to activate the case study!
              </p>
            )}
          </div>

          {/* Optional Custom Filename */}
          <div>
            <label className="block font-sans text-xs font-semibold text-navy-deep mb-1.5">
              Exact Filename (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. cover-fintech.jpg or n8n-automation.png"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              className="w-full rounded-xl border border-border bg-white px-3.5 py-2 font-mono text-xs text-navy-deep placeholder:text-text-muted focus:border-royal-blue focus:outline-none"
            />
          </div>
        </div>

        {/* File Dropzone */}
        <div>
          <label className="block font-sans text-xs font-semibold text-navy-deep mb-1.5">
            Select Image (PNG, JPG, WEBP, SVG)
          </label>
          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/svg+xml"
              onChange={handleFileChange}
              className="block w-full text-xs text-text-muted file:mr-4 file:rounded-xl file:border-0 file:bg-navy-deep file:px-4 file:py-2.5 file:font-sans file:text-xs file:font-semibold file:text-white hover:file:bg-royal-blue cursor-pointer"
            />

            <button
              type="submit"
              disabled={!file || isUploading}
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-gold px-5 py-2.5 font-sans text-xs font-bold text-navy-deep shadow-sm transition-all hover:shadow-md disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Uploading...</span>
                </>
              ) : (
                <>
                  <UploadCloud className="h-4 w-4" />
                  <span>Upload Image</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Success Banner & Copy Path */}
      {uploadedUrl && (
        <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/80 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-900">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>Image successfully uploaded and live!</span>
            </div>

            <button
              onClick={() => copyToClipboard(uploadedUrl)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1 font-mono text-xs font-semibold text-emerald-900 border border-emerald-200 shadow-2xs hover:bg-emerald-100"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy URL</span>
            </button>
          </div>

          <div className="mt-2 font-mono text-xs text-emerald-800 break-all select-all">
            {uploadedUrl}
          </div>
        </div>
      )}
    </div>
  )
}
