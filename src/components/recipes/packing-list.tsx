"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type ReactElement,
} from "react";

import {
  IonButton,
  IonCheckbox,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonPage,
  IonProgressBar,
  IonTitle,
  IonToast,
  IonToolbar,
} from "@/components/ionic";
import { Glyph } from "@/components/ui/glyph";
import { INITIAL_PACKING, type PackingItem } from "@/content/demos";
import { insertAt, moveItem } from "@/lib/collection";
import { cn } from "@/lib/utils";

export function PackingList(): ReactElement {
  const [items, setItems] = useState<PackingItem[]>(() =>
    INITIAL_PACKING.map((item) => ({ ...item })),
  );
  const [draft, setDraft] = useState("");
  const [removed, setRemoved] = useState<{ item: PackingItem; index: number } | null>(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  const listRef = useRef<HTMLDivElement>(null);
  const cleanupDragRef = useRef<(() => void) | null>(null);
  const dragRef = useRef<{
    id: string;
    label: string;
    pointerId: number;
    originalIndex: number;
    originalItems: PackingItem[];
    rowCenters: number[];
    startScrollTop: number;
  } | null>(null);
  const itemsRef = useRef(items);

  useEffect(() => {
    itemsRef.current = items;
  }, [items]);

  useEffect(() => {
    return () => cleanupDragRef.current?.();
  }, []);

  const packed = useMemo(() => items.filter((item) => item.packed).length, [items]);
  const total = items.length;
  const progress = total === 0 ? 0 : packed / total;

  function commitOrder(next: PackingItem[], message: string): void {
    itemsRef.current = next;
    setItems(next);
    if (message) setAnnouncement(message);
  }

  function addItem(): void {
    const label = draft.trim();
    if (!label) return;
    setItems((current) => [
      ...current,
      { id: `item-${Date.now()}`, label, category: "Campo", packed: false },
    ]);
    setDraft("");
  }

  function toggleItem(id: string, checked: boolean): void {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, packed: checked } : item)),
    );
  }

  function removeItem(id: string): void {
    const index = items.findIndex((item) => item.id === id);
    const item = items[index];
    if (!item) return;
    setItems((current) => current.filter((entry) => entry.id !== id));
    setRemoved({ item, index });
    setToastMessage(`Eliminado: ${item.label}`);
    setToastOpen(true);
  }

  function undoRemove(): void {
    if (!removed) return;
    setItems((current) => insertAt(current, removed.index, removed.item));
    setRemoved(null);
    setToastOpen(false);
  }

  function resetList(): void {
    cleanupDragRef.current?.();
    cleanupDragRef.current = null;
    dragRef.current = null;
    setDraggingId(null);
    const next = INITIAL_PACKING.map((item) => ({ ...item }));
    commitOrder(next, "Lista restablecida");
    setDraft("");
    setRemoved(null);
    setToastOpen(false);
  }

  function scrollContainer(): HTMLElement | null {
    const frame = listRef.current?.closest(".device-frame");
    const content = frame?.querySelector("ion-content");
    return content?.shadowRoot?.querySelector(".inner-scroll") ?? null;
  }

  function startDrag(
    event: PointerEvent<HTMLButtonElement>,
    item: PackingItem,
    index: number,
  ): void {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const list = listRef.current;
    if (!list) return;
    cleanupDragRef.current?.();
    const listRect = list.getBoundingClientRect();
    const rows = Array.from(list.querySelectorAll<HTMLElement>("ion-item-sliding"));
    const rowCenters = rows.map((row) => {
      const rect = row.getBoundingClientRect();
      return rect.top - listRect.top + rect.height / 2;
    });
    const originalItems = itemsRef.current.map((entry) => ({ ...entry }));
    dragRef.current = {
      id: item.id,
      label: item.label,
      pointerId: event.pointerId,
      originalIndex: index,
      originalItems,
      rowCenters,
      startScrollTop: scrollContainer()?.scrollTop ?? 0,
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // La captura es opcional; los listeners de window mantienen el arrastre.
    }
    setDraggingId(item.id);
    setAnnouncement(`Moviendo ${item.label}`);

    const handleMove = (moveEvent: globalThis.PointerEvent): void => {
      const drag = dragRef.current;
      if (!drag || moveEvent.pointerId !== drag.pointerId) return;
      moveEvent.preventDefault();
      const scroller = scrollContainer();
      const frame = listRef.current?.closest(".device-frame");
      if (scroller && frame) {
        const frameRect = frame.getBoundingClientRect();
        if (moveEvent.clientY < frameRect.top + 64) scroller.scrollTop -= 12;
        else if (moveEvent.clientY > frameRect.bottom - 64) scroller.scrollTop += 12;
      }
      const currentList = listRef.current;
      if (!currentList) return;
      const currentRect = currentList.getBoundingClientRect();
      const scrollDelta = (scroller?.scrollTop ?? 0) - drag.startScrollTop;
      const y = moveEvent.clientY - currentRect.top + scrollDelta;
      let to = 0;
      drag.rowCenters.forEach((center, rowIndex) => {
        if (y >= center) to = rowIndex;
      });
      to = Math.max(0, Math.min(to, drag.originalItems.length - 1));
      const next = moveItem(drag.originalItems, drag.originalIndex, to);
      const currentOrder = itemsRef.current.map((entry) => entry.id);
      const nextOrder = next.map((entry) => entry.id);
      if (currentOrder.some((id, idIndex) => id !== nextOrder[idIndex])) {
        commitOrder(next, `${drag.label} movido a la posición ${to + 1} de ${next.length}`);
      }
    };

    const finish = (endEvent: globalThis.PointerEvent): void => {
      const drag = dragRef.current;
      if (!drag || endEvent.pointerId !== drag.pointerId) return;
      dragRef.current = null;
      cleanupDragRef.current?.();
      cleanupDragRef.current = null;
      setDraggingId(null);
      const finalIndex = itemsRef.current.findIndex((entry) => entry.id === drag.id);
      setAnnouncement(
        finalIndex >= 0
          ? `${drag.label} en la posición ${finalIndex + 1} de ${itemsRef.current.length}`
          : "Reordenamiento finalizado",
      );
    };

    window.addEventListener("pointermove", handleMove, { passive: false });
    window.addEventListener("pointerup", finish);
    window.addEventListener("pointercancel", finish);
    cleanupDragRef.current = () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerup", finish);
      window.removeEventListener("pointercancel", finish);
    };
  }

  function moveWithKeyboard(
    event: KeyboardEvent<HTMLButtonElement>,
    item: PackingItem,
    index: number,
  ): void {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const to = event.key === "ArrowUp" ? index - 1 : index + 1;
    const current = itemsRef.current;
    if (to < 0 || to >= current.length || to === index) return;
    const next = moveItem(current, index, to);
    commitOrder(next, `${item.label} movido a la posición ${to + 1} de ${next.length}`);
    requestAnimationFrame(() => {
      listRef.current
        ?.querySelector<HTMLButtonElement>(`button[data-reorder-id="${item.id}"]`)
        ?.focus();
    });
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Lista de equipaje</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <p className="sr-only" aria-live="polite">
          {announcement}
        </p>
        <div className="home-progress-row">
          <span>
            {packed} de {total} empacados
          </span>
          <button
            type="button"
            className="text-[0.68rem] font-semibold text-[var(--primary-strong)] underline-offset-2 hover:underline"
            onClick={resetList}
          >
            Restablecer
          </button>
        </div>
        <IonProgressBar
          value={progress}
          aria-label={`Progreso de equipaje: ${packed} de ${total}`}
        />

        <form
          className="mt-3 grid gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            addItem();
          }}
        >
          <IonInput
            label="Añadir elemento"
            labelPlacement="floating"
            fill="outline"
            placeholder="Ej. Sombrero de sol"
            value={draft}
            onIonInput={(event) => setDraft(String(event.detail.value ?? ""))}
          />
          <IonButton type="submit" expand="block" disabled={!draft.trim()}>
            Añadir a la lista
          </IonButton>
        </form>

        {items.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[var(--line-strong)] p-4 text-center text-xs text-[var(--text-muted)]">
            La lista está vacía. Añade un elemento o pulsa Restablecer.
          </div>
        ) : (
          <div ref={listRef}>
            <IonList className="mt-2">
              {items.map((item, index) => (
                <IonItemSliding
                  key={item.id}
                  className={cn(draggingId === item.id && "reorder-dragging")}
                >
                  <IonItem>
                    <IonCheckbox
                      slot="start"
                      checked={item.packed}
                      aria-label={`${item.packed ? "Desmarcar" : "Marcar"} ${item.label}`}
                      onIonChange={(event) => toggleItem(item.id, event.detail.checked)}
                    />
                    <IonLabel className={item.packed ? "line-through opacity-[0.65]" : undefined}>
                      {item.label}
                    </IonLabel>
                    <IonButton
                      fill="clear"
                      size="small"
                      slot="end"
                      color="danger"
                      aria-label={`Eliminar ${item.label}`}
                      onClick={() => removeItem(item.id)}
                    >
                      <Glyph name="trash" size={16} />
                    </IonButton>
                    <button
                      type="button"
                      slot="end"
                      className={cn("reorder-handle", draggingId === item.id && "is-dragging")}
                      data-reorder-id={item.id}
                      aria-label={`Reordenar ${item.label}: arrastra o usa las flechas arriba y abajo`}
                      onPointerDown={(event) => startDrag(event, item, index)}
                      onKeyDown={(event) => moveWithKeyboard(event, item, index)}
                    >
                      <Glyph name="menu" size={16} />
                    </button>
                  </IonItem>
                  <IonItemOptions side="end">
                    <IonItemOption color="danger" onClick={() => removeItem(item.id)}>
                      Eliminar
                    </IonItemOption>
                  </IonItemOptions>
                </IonItemSliding>
              ))}
            </IonList>
          </div>
        )}

        <IonToast
          isOpen={toastOpen}
          message={toastMessage}
          duration={2600}
          position="bottom"
          onDidDismiss={() => {
            setToastOpen(false);
            setRemoved(null);
          }}
          buttons={
            removed
              ? [
                  {
                    text: "Deshacer",
                    handler: () => {
                      undoRemove();
                    },
                  },
                ]
              : []
          }
        />
      </IonContent>
    </IonPage>
  );
}
