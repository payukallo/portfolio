import { useEffect, useId, useRef, useState } from "react";

import type { KeyboardEvent, PointerEvent } from "react";

import { createPortal } from "react-dom";

import {
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaTimes,
  FaImage,
} from "react-icons/fa";

import type { GalleryImage } from "../../types/gallery";

import "../../assets/styles/projectGallery.css";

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
  const [active, setActive] = useState(0);

  const [hasNavigated, setHasNavigated] = useState(false);

  const [isOpen, setIsOpen] = useState(false);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const dialogStageRef = useRef<HTMLDivElement>(null);

  const expandRef = useRef<HTMLButtonElement>(null);

  const closeRef = useRef<HTMLButtonElement>(null);

  const gesture = useRef<{
    id: number;
    x: number;
    y: number;
  } | null>(null);

  const suppressClick = useRef(false);

  const titleId = useId();

  const dialogTitleId = useId();

  const total = images.length;

  const current = images[active] ?? images[0];

  const isPortrait = current.height > current.width;

  useEffect(() => {
    if (!isOpen) return;

    const stage = dialogStageRef.current;

    if (stage) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
  }, [isOpen, current.id]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  function select(index: number) {
    setHasNavigated(true);

    setActive(((index % total) + total) % total);
  }

  function navigate(direction: number) {
    setHasNavigated(true);

    setActive((previous) => (previous + direction + total) % total);
  }

  function openPreview() {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    dialog.showModal();

    setIsOpen(true);

    closeRef.current?.focus();
  }

  function closePreview() {
    dialogRef.current?.close();
  }

  function handleClose() {
    setIsOpen(false);

    gesture.current = null;

    suppressClick.current = false;

    expandRef.current?.focus({
      preventScroll: true,
    });
  }

  function handleKeyboard(event: KeyboardEvent<HTMLElement>) {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        event.stopPropagation();
        navigate(-1);
        break;

      case "ArrowRight":
        event.preventDefault();
        event.stopPropagation();
        navigate(1);
        break;

      case "Home":
        event.preventDefault();
        event.stopPropagation();
        select(0);
        break;

      case "End":
        event.preventDefault();
        event.stopPropagation();
        select(total - 1);
        break;
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    suppressClick.current = false;

    gesture.current = null;

    if (!event.isPrimary || event.pointerType === "mouse") {
      return;
    }

    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    const start = gesture.current;

    gesture.current = null;

    if (!start || start.id !== event.pointerId) {
      return;
    }

    const dx = event.clientX - start.x;

    const dy = event.clientY - start.y;

    if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      suppressClick.current = true;

      navigate(dx < 0 ? 1 : -1);
    }
  }

  function clearGesture() {
    gesture.current = null;
  }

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
        onClick={(event) => {
          if (suppressClick.current && event.detail !== 0) {
            suppressClick.current = false;
            return;
          }

          openPreview();
        }}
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
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closePreview();
            }
          }}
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
