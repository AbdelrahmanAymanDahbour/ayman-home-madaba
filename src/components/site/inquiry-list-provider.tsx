"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CATEGORIES, type Category } from "@/lib/brand";
import { toast } from "@/hooks/use-toast";

const STORAGE_KEY = "ayman-home-inquiry-list-v1";
const MAX_NOTE_LENGTH = 160;

export type InquiryItemKind = "category" | "product";

export type InquiryItem = Readonly<{
  id: string;
  kind: InquiryItemKind;
  name: string;
  href: string;
  image: string;
  note: string;
}>;

export type InquiryItemInput = Readonly<{
  id: string;
  kind?: InquiryItemKind;
  name: string;
  href: string;
  image: string;
  note?: string;
}>;

export function categoryToInquiryInput(category: Category): InquiryItemInput {
  return {
    id: category.slug,
    kind: "category",
    name: category.name,
    href: `/categories/${category.slug}`,
    image: category.image,
  };
}

const VALID_CATEGORY_SLUGS = new Set(CATEGORIES.map((c) => c.slug));
const EMPTY_ITEMS: readonly InquiryItem[] = [];

let cachedRaw: string | null = null;
let cachedItems: readonly InquiryItem[] = EMPTY_ITEMS;
let storageUnavailable = false;
const listeners = new Set<() => void>();

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isInquiryItemKind(value: unknown): value is InquiryItemKind {
  return value === "category" || value === "product";
}

function isSafeInternalPath(value: unknown): value is string {
  return (
    typeof value === "string" && value.startsWith("/") && !value.startsWith("//")
  );
}

function sanitizeStoredItem(raw: unknown): InquiryItem | null {
  if (!isRecord(raw)) return null;

  const { id, kind, name, href, image, note } = raw;
  if (
    typeof id !== "string" ||
    !id.trim() ||
    !isInquiryItemKind(kind) ||
    typeof name !== "string" ||
    !name.trim() ||
    !isSafeInternalPath(href) ||
    !isSafeInternalPath(image)
  ) {
    return null;
  }

  if (kind === "category" && !VALID_CATEGORY_SLUGS.has(id)) {
    return null;
  }

  const safeNote =
    typeof note === "string" ? note.slice(0, MAX_NOTE_LENGTH) : "";

  return {
    id,
    kind,
    name: name.trim(),
    href,
    image,
    note: safeNote,
  };
}

function parseStoredItems(raw: string): readonly InquiryItem[] {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return EMPTY_ITEMS;

    const seen = new Set<string>();
    const validated: InquiryItem[] = [];

    for (const entry of parsed) {
      const item = sanitizeStoredItem(entry);
      if (item && !seen.has(item.id)) {
        seen.add(item.id);
        validated.push(item);
      }
    }

    return validated.length > 0 ? validated : EMPTY_ITEMS;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getSnapshot(): readonly InquiryItem[] {
  if (typeof window === "undefined") {
    return EMPTY_ITEMS;
  }

  if (storageUnavailable) {
    return cachedItems;
  }

  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    storageUnavailable = true;
    return cachedItems;
  }

  if (raw === cachedRaw) {
    return cachedItems;
  }

  cachedRaw = raw;
  cachedItems = raw ? parseStoredItems(raw) : EMPTY_ITEMS;
  return cachedItems;
}

function getServerSnapshot(): readonly InquiryItem[] {
  return EMPTY_ITEMS;
}

function emitChange() {
  listeners.forEach((listener) => listener());
}

function writeItems(nextItems: readonly InquiryItem[]) {
  const normalized = nextItems.length > 0 ? nextItems : EMPTY_ITEMS;
  const serialized = JSON.stringify(normalized);
  cachedItems = normalized;

  if (typeof window !== "undefined" && !storageUnavailable) {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
    } catch {
      storageUnavailable = true;
    }
  }

  emitChange();
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  if (typeof window === "undefined") {
    return () => {
      listeners.delete(listener);
    };
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      storageUnavailable = false;
      listener();
    }
  };

  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

type InquiryListContextValue = Readonly<{
  items: readonly InquiryItem[];
  count: number;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  openList: () => void;
  isInList: (id: string) => boolean;
  addItem: (input: InquiryItemInput) => void;
  removeItem: (id: string) => void;
  toggleItem: (input: InquiryItemInput) => void;
  updateNote: (id: string, note: string) => void;
  clearList: () => void;
}>;

const InquiryListContext = createContext<InquiryListContextValue | null>(null);

export function InquiryListProvider({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [isOpen, setIsOpen] = useState(false);

  const openList = useCallback(() => {
    setIsOpen(true);
  }, []);

  const isInList = useCallback(
    (id: string) => items.some((item) => item.id === id),
    [items]
  );

  const addItem = useCallback((input: InquiryItemInput) => {
    const current = getSnapshot();
    if (current.some((item) => item.id === input.id)) {
      return;
    }

    const sanitized = sanitizeStoredItem({
      id: input.id,
      kind: input.kind ?? "category",
      name: input.name,
      href: input.href,
      image: input.image,
      note: input.note ?? "",
    });
    if (!sanitized) return;

    writeItems([...current, sanitized]);
    toast({
      title: "تمت الإضافة إلى قائمة الاستفسار",
      description: `تمت إضافة «${sanitized.name}» إلى قائمتك.`,
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    const current = getSnapshot();
    const target = current.find((item) => item.id === id);
    if (!target) return;

    writeItems(current.filter((item) => item.id !== id));
    toast({
      title: "تمت الإزالة من قائمة الاستفسار",
      description: `تمت إزالة «${target.name}» من قائمتك.`,
    });
  }, []);

  const toggleItem = useCallback(
    (input: InquiryItemInput) => {
      const exists = getSnapshot().some((item) => item.id === input.id);
      if (exists) {
        removeItem(input.id);
      } else {
        addItem(input);
      }
    },
    [addItem, removeItem]
  );

  const updateNote = useCallback((id: string, note: string) => {
    const current = getSnapshot();
    const clamped = note.slice(0, MAX_NOTE_LENGTH);
    let changed = false;

    const updated = current.map((item) => {
      if (item.id !== id || item.note === clamped) {
        return item;
      }
      changed = true;
      return { ...item, note: clamped };
    });

    if (changed) {
      writeItems(updated);
    }
  }, []);

  const clearList = useCallback(() => {
    const current = getSnapshot();
    if (current.length === 0) return;

    writeItems(EMPTY_ITEMS);
    toast({
      title: "تم مسح قائمة الاستفسار",
      description: "يمكنك إضافة الأقسام التي تهمك في أي وقت.",
    });
  }, []);

  const value = useMemo<InquiryListContextValue>(
    () => ({
      items,
      count: items.length,
      isOpen,
      setIsOpen,
      openList,
      isInList,
      addItem,
      removeItem,
      toggleItem,
      updateNote,
      clearList,
    }),
    [
      items,
      isOpen,
      openList,
      isInList,
      addItem,
      removeItem,
      toggleItem,
      updateNote,
      clearList,
    ]
  );

  return (
    <InquiryListContext.Provider value={value}>
      {children}
    </InquiryListContext.Provider>
  );
}

export function useInquiryList(): InquiryListContextValue {
  const ctx = useContext(InquiryListContext);
  if (!ctx) {
    throw new Error("useInquiryList must be used within InquiryListProvider");
  }
  return ctx;
}
