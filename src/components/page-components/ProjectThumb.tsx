import React from 'react';
import { getAssetPath } from '../../utils/assetUtils';
import { LabItem, LandingProject, TAGS, TagId } from '../../data/landingProjects';

/* Card pieces shared by the landing page, the Projects page and the Creative
   Lab page. Styled in landing-style.css. */

export const TagPills: React.FC<{ tags: TagId[] }> = ({ tags }) => (
  <ul className="tags">
    {tags.map(tag => (
      <li key={tag}>{TAGS[tag]}</li>
    ))}
  </ul>
);

/** A thumbnail where the project has one, the reference placeholder where not. */
export const Thumb: React.FC<{
  item: LandingProject | LabItem;
  className?: string;
  style?: React.CSSProperties;
}> = ({ item, className, style }) => {
  const classes = className ? `thumb ${className}` : 'thumb';

  if (!item.image) {
    return (
      <div className={`ph ${className ?? ''}`.trim()} style={style}>
        <span>Thumbnail: {item.img}</span>
      </div>
    );
  }

  if (item.mediaType === 'video') {
    return (
      <video
        className={classes}
        style={style}
        src={getAssetPath(item.image)}
        autoPlay
        loop
        muted
        playsInline
        aria-label={item.img}
      />
    );
  }

  return (
    <img className={classes} style={style} src={getAssetPath(item.image)} alt={item.img} />
  );
};
