import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface MediaSlotProps {
  src: string;
  alt: string;
  slotLabel: string;
  aspectClass?: string;
  className?: string;
  imgClassName?: string;
  lazy?: boolean;
  width?: number;
  height?: number;
}

export function MediaSlot({
  src,
  alt,
  slotLabel,
  aspectClass = 'aspect-[16/10]',
  className = '',
  imgClassName = 'object-center',
  lazy = true,
  width = 1120,
  height = 747,
}: MediaSlotProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F4F5] dark:bg-[#18181D] border border-[#E4E4E7] dark:border-[#27272A] ${aspectClass} ${className}`}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={lazy ? 'lazy' : 'eager'}
          decoding={lazy ? 'async' : 'sync'}
          fetchPriority={lazy ? 'low' : 'auto'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4F4F5] dark:bg-[#18181D]"
        >
          <ImageIcon className="w-6 h-6 text-[#5B5B63] dark:text-[#A1A1AA] mb-2" aria-hidden="true" />
          <span className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">{slotLabel}</span>
          <span className="mt-1 text-xs text-[#5B5B63] dark:text-[#A1A1AA] max-w-[26ch]">{alt}</span>
        </div>
      )}
    </div>
  );
}
