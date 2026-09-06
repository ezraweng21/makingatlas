import type { AtlasEntry, SubjectId } from './atlas-data';
import topicImageData from './topic-images.json';

export type TopicImage = {
  src: string;
  alt: string;
  credit: string;
  source: string;
  license: string;
  assetTitle: string;
  assetId: string;
};

export function topicImageKey(subjectId: SubjectId, title: string) {
  return `${subjectId}:${title}`;
}

export function topicImage(subjectId: SubjectId, title: string): TopicImage | undefined {
  return (topicImageData as Record<string, TopicImage>)[topicImageKey(subjectId, title)];
}

export function TopicPreview({
  subjectId,
  entry,
  compact = false,
  hero = false,
}: {
  subjectId: SubjectId;
  entry: AtlasEntry;
  compact?: boolean;
  hero?: boolean;
}) {
  const asset = topicImage(subjectId, entry.title);

  return (
    <figure className={`topic-preview ${compact ? 'topic-preview-compact' : ''} ${hero ? 'topic-preview-hero' : ''}`}>
      {asset ? (
        <>
          <img src={asset.src} alt={asset.alt} width={hero ? 960 : 480} height={hero ? 540 : 270} loading={hero ? 'eager' : 'lazy'} />
          <figcaption className="preview-credit">
            <span>{asset.assetTitle}</span>
            <span>
              {asset.credit} · <a href={asset.source} target="_blank" rel="noreferrer">Source</a> ·{' '}
              <a href={asset.license} target="_blank" rel="noreferrer">License</a>
            </span>
          </figcaption>
        </>
      ) : (
        <div className="topic-image-missing" role="img" aria-label={`Visual pending for ${entry.title}`}>
          <span>{entry.category}</span>
          <strong>{entry.keywords.slice(0, 3).join(' · ')}</strong>
        </div>
      )}
    </figure>
  );
}
