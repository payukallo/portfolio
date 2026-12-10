import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent, PointerEvent } from "react";
import type { GalleryImage } from "../../types/gallery";

export function useProjectGallery(
  images: readonly GalleryImage[]
) {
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

  function handleStageClick(
    event: MouseEvent<HTMLElement>
  ) {
    if (suppressClick.current && event.detail !== 0) {
      suppressClick.current = false;
      return;
    }

    openPreview();
  }

  function handleDialogClick(
    event: MouseEvent<HTMLDialogElement>
  ) {
    if (event.target === event.currentTarget) {
      closePreview();
    }
  }

  return {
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
  };
}
