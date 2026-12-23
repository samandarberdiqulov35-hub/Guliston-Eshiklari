import { useState } from 'react';
import { DoorClosed } from 'lucide-react';

interface DoorImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function DoorImage({
  src,
  alt,
  className = 'h-full w-full object-cover object-center',
  loading = 'lazy',
}: DoorImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4EFE6] p-6 text-center text-[#97773E]">
        <DoorClosed className="mb-3 h-10 w-10 stroke-[1.25]" aria-hidden="true" />
        <span className="max-w-[16ch] text-xs leading-relaxed text-[#4E5257]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
