import { clsx } from 'clsx';
import styles from './Specimen.module.css';
import { specimens, type Entry, type SpecimenName } from './specimens';

interface SpecimenProps {
  name: SpecimenName;
  /** `sizes` attribute, i.e. how wide the cut-out is on the page. */
  sizes: string;
  className?: string;
  /** Scroll parallax. Positive values lag behind the page, negative ones run ahead. */
  depth?: number;
  /** How far, in px, the cut-out leans towards the pointer. */
  drift?: number;
  /** Stands on its foot and stirs a little, as if a window were open. */
  sways?: boolean;
  /** Leave empty for purely decorative cut-outs. */
  alt?: string;
  /** On the first plate: loads at once and enters as soon as it is there. */
  priority?: boolean;
}

/**
 * Runs while the page is still being read, long before React: the entrance of the first
 * picture waits until there is a picture. Without a script it does not wait.
 */
const awaitPicture = `<script>(function(i){i.dataset.entrance='waiting';var s=function(){i.dataset.entrance='now'};i.decode().then(s,s)})(document.currentScript.parentNode.previousElementSibling)</script>`;

/** A painted cut-out from the asset library, with optional depth. */
export function Specimen({
  name,
  sizes,
  className,
  depth,
  drift,
  sways,
  alt = '',
  priority = false,
}: SpecimenProps) {
  const { renditions, enters }: Entry = specimens[name];
  const largest = renditions[renditions.length - 1];

  return (
    <div className={clsx(styles.specimen, className)} data-depth={depth}>
      <div className={styles.drift} data-drift={drift}>
        {/* next/image is wired to a Cloudinary loader here; these files are local
            and already cut to size, so a plain <img> with srcset is the right tool. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.image}
          src={renditions[0].src}
          srcSet={renditions.map(r => `${r.src} ${r.width}w`).join(', ')}
          sizes={sizes}
          width={largest.width}
          height={largest.height}
          alt={alt}
          data-enters={enters}
          data-entrance={priority ? 'now' : undefined}
          data-sways={sways ? '' : undefined}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          draggable={false}
          suppressHydrationWarning={priority}
        />
        {priority && (
          <span hidden dangerouslySetInnerHTML={{ __html: awaitPicture }} />
        )}
      </div>
    </div>
  );
}
