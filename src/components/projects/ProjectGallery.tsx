import "../../assets/styles/projectGallery.css";
import { useState } from "react";
import { useProjectGallery } from "../hooks/useProjectGallery";
import { createPortal } from "react-dom";
import type { GalleryImage } from "../../types/gallery";
import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaTimes,
  FaImage,
} from "react-icons/fa";

interface ProjectGalleryProps {
  images: readonly GalleryImage[];
}

interface PreviewImageProps {
  image: GalleryImage;
  priority?: boolean;
  fullscreen?: boolean;
  animate?: boolean;
}

const previewSizes =
  "(max-width: 768px) calc(100vw - 34px), " +
  "(max-width: 1440px) calc(100vw - 50px), " +
  "1390px";

function PreviewImage({
  image,
  priority = false,
  fullscreen = false,
  animate = false,
}: PreviewImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="project-gallery-image-fallback"
        role="img"
        aria-label={`${image.title}: image unavailable`}
      >
        <FaImage aria-hidden="true" />

        <span>Preview unavailable</span>
      </div>
    );
  }

  return (
    <img
      className={[
        "project-gallery-image",
        animate ? "project-gallery-fade" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      srcSet={image.srcSet}
      sizes={
        fullscreen
          ? image.height > image.width
            ? "(max-width: 812px) calc(100vw - 24px), 780px"
            : "(max-width: 768px) 100vw, 95vw"
          : previewSizes
      }
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading="eager"
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

function GalleryContent({ images }: ProjectGalleryProps) {
  const {
    active,
    hasNavigated,
    isOpen,
    dialogRef,
    dialogStageRef,
    expandRef,
    closeRef,
    titleId,
    dialogTitleId,
    total,
    current,
    isPortrait,
    select,
    navigate,
    closePreview,
    handleClose,
    handleKeyboard,
    handlePointerDown,
    handlePointerUp,
    clearGesture,
    handleStageClick,
    handleDialogClick,
  } = useProjectGallery(images);

  const controls = (
    <div className="project-gallery-controls">
      <button
        type="button"
        className="project-gallery-nav-button"
        aria-label="Previous screenshot"
        onClick={() => navigate(-1)}
      >
        <FaChevronLeft aria-hidden="true" />
      </button>

      <span
        className="project-gallery-counter"
        aria-live="polite"
        aria-atomic="true"
      >
        {active + 1} / {total}
      </span>

      <button
        type="button"
        className="project-gallery-nav-button"
        aria-label="Next screenshot"
        onClick={() => navigate(1)}
      >
        <FaChevronRight aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <section
      className="project-gallery"
      aria-labelledby={titleId}
      aria-roledescription="carousel"
      onKeyDown={handleKeyboard}
    >
      <h2 className="project-gallery-heading" id={titleId}>
        Project Preview
      </h2>

      <button
        type="button"
        ref={expandRef}
        className="project-gallery-stage"
        aria-label={`Open fullscreen preview: ${current.title}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={clearGesture}
        onClick={handleStageClick}
      >
        <PreviewImage
          key={current.id}
          image={current}
          priority={!hasNavigated}
          animate={hasNavigated}
        />

        <span className="project-gallery-expand" aria-hidden="true">
          <FaExpand />
        </span>
      </button>

      {controls}

      <div
        className="project-gallery-caption"
        aria-live="polite"
        aria-atomic="true"
      >
        <h3>{current.title}</h3>

        <p>{current.description}</p>
      </div>

      <div
        className="project-gallery-thumbnails"
        role="group"
        aria-label="Choose a project screenshot"
      >
        {images.map((image, index) => (
          <button
            type="button"
            key={image.id}
            className={[
              "project-gallery-thumbnail",
              index === active ? "is-active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-label={`Screenshot ${index + 1}: ${image.title}`}
            aria-pressed={index === active}
            onClick={() => select(index)}
          >
            <img
              src={image.thumbnail}
              alt=""
              width={240}
              height={Math.round((image.height * 240) / image.width)}
              loading="lazy"
              fetchPriority="low"
              decoding="async"
              draggable={false}
            />

            <span
              className="project-gallery-thumbnail-number"
              aria-hidden="true"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>

      {createPortal(
        <dialog
          ref={dialogRef}
          className="project-gallery-dialog"
          aria-labelledby={dialogTitleId}
          onKeyDown={handleKeyboard}
          onClose={handleClose}
          onClick={handleDialogClick}
        >
          <div className="project-gallery-dialog-content">
            <header className="project-gallery-dialog-header">
              <h2 id={dialogTitleId}>{current.title}</h2>

              <button
                type="button"
                ref={closeRef}
                className="project-gallery-nav-button"
                aria-label="Close fullscreen preview"
                onClick={closePreview}
              >
                <FaTimes aria-hidden="true" />
              </button>
            </header>

            <div
              ref={dialogStageRef}
              className={[
                "project-gallery-dialog-stage",
                isPortrait ? "is-portrait" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              tabIndex={isPortrait ? 0 : undefined}
              role={isPortrait ? "region" : undefined}
              aria-label={
                isPortrait ? "Scrollable screenshot preview" : undefined
              }
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={clearGesture}
            >
              {isOpen && (
                <PreviewImage
                  key={current.id}
                  image={current}
                  fullscreen
                  animate={hasNavigated}
                />
              )}
            </div>

            {controls}
          </div>
        </dialog>,
        document.body
      )}
    </section>
  );
}

export function ProjectGallery({ images }: ProjectGalleryProps) {
  if (!images.length) return null;

  return <GalleryContent images={images} />;
}
