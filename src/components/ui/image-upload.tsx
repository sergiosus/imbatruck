'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';

const MAX_IMAGES = 8;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

interface ImageUploadProps {
  images: string[];
  onChange: (urls: string[]) => void;
  userId?: string;
  disabled?: boolean;
}

export function ImageUpload({ images, onChange, userId, disabled }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadFiles = useCallback(
    async (files: FileList | null) => {
      if (!files?.length || images.length >= MAX_IMAGES) return;
      setError(null);
      setUploading(true);

      try {
        const { createClient } = await import('@/lib/supabase/client');
        const supabase = createClient();

        const toUpload = Array.from(files).slice(0, MAX_IMAGES - images.length);
        const newUrls: string[] = [];

        for (const file of toUpload) {
          if (file.size > MAX_FILE_SIZE) {
            setError(`File ${file.name} exceeds 5MB limit`);
            continue;
          }
          if (!ACCEPTED_TYPES.includes(file.type)) {
            setError(`Invalid file type: ${file.name}`);
            continue;
          }

          const ext = file.name.split('.').pop() || 'jpg';
          const prefix = userId ? `${userId}/` : '';
          const path = `${prefix}listings/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

          const { data, error: uploadError } = await supabase.storage
            .from('truck-images')
            .upload(path, file, { upsert: false });

          if (uploadError) throw uploadError;

          const {
            data: { publicUrl },
          } = supabase.storage.from('truck-images').getPublicUrl(data.path);
          newUrls.push(publicUrl);
        }

        onChange([...images, ...newUrls]);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Upload failed');
      } finally {
        setUploading(false);
      }
    },
    [images, onChange, userId]
  );

  const removeImage = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground">
        Photos (up to {MAX_IMAGES})
      </label>
      <div className="flex flex-wrap gap-3">
        {images.map((url, i) => (
          <div
            key={url}
            className="relative aspect-square w-24 overflow-hidden rounded-xl border border-border bg-muted"
          >
            <Image
              src={url}
              alt={`Upload ${i + 1}`}
              fill
              className="object-cover"
              sizes="96px"
            />
            {!disabled && (
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute right-1 top-1 rounded-full bg-destructive/90 p-1.5 text-white transition-colors hover:bg-destructive"
                aria-label="Remove image"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        ))}
        {images.length < MAX_IMAGES && !disabled && (
          <label className="flex aspect-square w-24 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/50 transition-colors hover:border-primary/50 hover:bg-muted">
            <input
              type="file"
              accept={ACCEPTED_TYPES.join(',')}
              multiple
              className="hidden"
              disabled={uploading}
              onChange={(e) => {
                uploadFiles(e.target.files);
                e.target.value = '';
              }}
            />
            {uploading ? (
              <span className="text-xs text-muted-foreground">Uploading...</span>
            ) : (
              <>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-muted-foreground"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" x2="12" y1="3" y2="15" />
                </svg>
                <span className="mt-1 text-xs text-muted-foreground">Add</span>
              </>
            )}
          </label>
        )}
      </div>
      {error && (
        <p className="text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}
