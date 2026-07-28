"use client";

import { useState, useRef, useCallback } from "react";

type Priority = "low" | "medium" | "high";

interface Card {
  id: string;
  title: string;
  priority: Priority;
  label: string;
}

interface Column {
  id: string;
  title: string;
  color: string;
  cards: Card[];
}

/**
 * Un plan technique n'encode pas la hiérarchie par la teinte mais par le poids
 * du trait : la priorité monte en intensité dans un seul hue. Reste lisible en
 * niveaux de gris, et ne réintroduit pas un arc-en-ciel dans une DA à un accent.
 */
const PRIORITY_STYLES: Record<Priority, string> = {
  low: "border-line text-faint",
  medium: "border-line-strong text-muted",
  high: "border-accent bg-accent/10 text-accent",
};

const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

/* Les catégories sont distinguées par leur libellé, pas par sept teintes. */
const DEFAULT_LABEL_STYLE = "bg-ink border-line text-muted";

const INITIAL_COLUMNS: Column[] = [
  {
    id: "todo",
    title: "To Do",
    color: "#7f828a",
    cards: [
      { id: "c1", title: "Design new landing page", priority: "high", label: "Design" },
      { id: "c2", title: "Write user documentation", priority: "medium", label: "Docs" },
      { id: "c3", title: "Set up CI/CD pipeline", priority: "low", label: "DevOps" },
    ],
  },
  {
    id: "in-progress",
    title: "In Progress",
    color: "#9ea1a8",
    cards: [
      { id: "c4", title: "Refactor authentication flow", priority: "high", label: "Dev" },
      { id: "c5", title: "Conduct user interviews", priority: "medium", label: "Research" },
    ],
  },
  {
    id: "review",
    title: "In Review",
    color: "#e9e7e2",
    cards: [
      { id: "c6", title: "A/B test new onboarding", priority: "medium", label: "UX" },
    ],
  },
  {
    id: "done",
    title: "Done",
    color: "#ff6a2b",
    cards: [
      { id: "c7", title: "Update color system tokens", priority: "low", label: "Design" },
      { id: "c8", title: "Fix mobile navigation bug", priority: "high", label: "Dev" },
    ],
  },
];

function uid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return Date.now().toString(36) + Math.random().toString(36).slice(2);
}

interface NewCardForm {
  title: string;
  priority: Priority;
  label: string;
}

const AVAILABLE_LABELS = ["Design", "Dev", "Research", "Docs", "DevOps", "UX", "QA"];

export default function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(INITIAL_COLUMNS);
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [form, setForm] = useState<NewCardForm>({ title: "", priority: "medium", label: "Dev" });
  const [editingCard, setEditingCard] = useState<{ colId: string; cardId: string } | null>(null);
  const [editTitle, setEditTitle] = useState("");

  // Drag state
  const dragging = useRef<{ colId: string; cardId: string } | null>(null);
  const dragOverCol = useRef<string | null>(null);
  const [dragOverColId, setDragOverColId] = useState<string | null>(null);

  // ---------- drag handlers ----------
  const onDragStart = useCallback((colId: string, cardId: string) => {
    dragging.current = { colId, cardId };
  }, []);

  const onDragOverCol = useCallback((colId: string, e: React.DragEvent) => {
    e.preventDefault();
    dragOverCol.current = colId;
    setDragOverColId(colId);
  }, []);

  const onDragLeaveCol = useCallback(() => {
    dragOverCol.current = null;
    setDragOverColId(null);
  }, []);

  const onDropCol = useCallback(
    (targetColId: string) => {
      if (!dragging.current) return;
      const { colId: srcColId, cardId } = dragging.current;
      if (srcColId === targetColId) {
        dragging.current = null;
        setDragOverColId(null);
        return;
      }
      setColumns((prev) => {
        const next = prev.map((col) => ({ ...col, cards: [...col.cards] }));
        const srcCol = next.find((c) => c.id === srcColId);
        const tgtCol = next.find((c) => c.id === targetColId);
        if (!srcCol || !tgtCol) return prev;
        const cardIndex = srcCol.cards.findIndex((c) => c.id === cardId);
        if (cardIndex === -1) return prev;
        const [card] = srcCol.cards.splice(cardIndex, 1);
        tgtCol.cards.push(card);
        return next;
      });
      dragging.current = null;
      setDragOverColId(null);
    },
    []
  );

  // ---------- add card ----------
  const openAddCard = (colId: string) => {
    setAddingTo(colId);
    setForm({ title: "", priority: "medium", label: "Dev" });
  };

  const submitNewCard = (colId: string) => {
    if (!form.title.trim()) return;
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId
          ? { ...col, cards: [...col.cards, { id: uid(), ...form, title: form.title.trim() }] }
          : col
      )
    );
    setAddingTo(null);
  };

  // ---------- delete card ----------
  const deleteCard = (colId: string, cardId: string) => {
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId ? { ...col, cards: col.cards.filter((c) => c.id !== cardId) } : col
      )
    );
  };

  // ---------- inline edit ----------
  const startEdit = (colId: string, card: Card) => {
    setEditingCard({ colId, cardId: card.id });
    setEditTitle(card.title);
  };

  const commitEdit = () => {
    if (!editingCard) return;
    const { colId, cardId } = editingCard;
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId
          ? {
              ...col,
              cards: col.cards.map((c) =>
                c.id === cardId ? { ...c, title: editTitle.trim() || c.title } : c
              ),
            }
          : col
      )
    );
    setEditingCard(null);
  };

  const totalCards = columns.reduce((s, c) => s + c.cards.length, 0);
  const doneCount = columns.find((c) => c.id === "done")?.cards.length ?? 0;

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Relevé de charge — cartouche mono, pas d'emoji : la DA est un plan */}
      <div className="flex flex-wrap gap-3">
        <span className="bp-label inline-flex items-baseline gap-2 border border-line px-3 py-2 text-faint">
          Total<span className="font-mono text-sm text-paper">{String(totalCards).padStart(2, "0")}</span>
        </span>
        <span className="bp-label inline-flex items-baseline gap-2 border border-line px-3 py-2 text-faint">
          Terminé<span className="font-mono text-sm text-paper">{String(doneCount).padStart(2, "0")}</span>
        </span>
        <span className="bp-label inline-flex items-baseline gap-2 border border-accent px-3 py-2 text-accent">
          En cours<span className="font-mono text-sm">{String(totalCards - doneCount).padStart(2, "0")}</span>
        </span>
      </div>

      {/* Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
        {columns.map((col) => (
          <div
            key={col.id}
            onDragOver={(e) => onDragOverCol(col.id, e)}
            onDragLeave={onDragLeaveCol}
            onDrop={() => onDropCol(col.id)}
            className={`flex flex-col rounded-[2px] border transition-colors min-h-[280px] ${
              dragOverColId === col.id
                ? "border-accent bg-accent/5"
                : "border-line bg-ink/40"
            }`}
          >
            {/* Column header */}
            <div className="flex items-center justify-between px-4 pt-4 pb-3">
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: col.color }}
                />
                <h3 className="font-semibold text-paper text-sm">{col.title}</h3>
                <span
                  className="text-xs font-medium px-1.5 py-0.5 rounded-[2px]"
                  style={{ backgroundColor: col.color + "22", color: col.color }}
                >
                  {col.cards.length}
                </span>
              </div>
              <button
                onClick={() => openAddCard(col.id)}
                className="text-faint hover:text-paper transition-colors text-lg leading-none"
                title="Add card"
              >
                +
              </button>
            </div>

            {/* Cards */}
            <div className="flex flex-col gap-2 px-3 pb-3 flex-1">
              {col.cards.map((card) => (
                <div
                  key={card.id}
                  draggable
                  onDragStart={() => onDragStart(col.id, card.id)}
                  className="group relative bg-ink-2 hover:bg-ink-2 border border-line/60 hover:border-line rounded-[2px] p-3 cursor-grab active:cursor-grabbing transition-all shadow-sm hover:shadow-md"
                >
                  {/* Edit / Delete controls */}
                  <div className="absolute top-2 right-2 hidden group-hover:flex gap-1">
                    <button
                      onClick={() => startEdit(col.id, card)}
                      className="text-faint hover:text-accent transition-colors text-xs p-0.5"
                      title="Edit"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => deleteCard(col.id, card.id)}
                      className="text-faint hover:text-accent transition-colors text-xs p-0.5"
                      title="Delete"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Title */}
                  {editingCard?.colId === col.id && editingCard?.cardId === card.id ? (
                    <input
                      autoFocus
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onBlur={commitEdit}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") commitEdit();
                        if (e.key === "Escape") setEditingCard(null);
                      }}
                      className="w-full bg-ink-2 text-paper text-sm rounded-[2px] px-2 py-1 outline-none border border-accent mb-2"
                    />
                  ) : (
                    <p className="text-sm text-paper font-medium leading-snug mb-2 pr-12">
                      {card.title}
                    </p>
                  )}

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                        PRIORITY_STYLES[card.priority]
                      }`}
                    >
                      {PRIORITY_LABELS[card.priority]}
                    </span>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full border font-medium ${
                        DEFAULT_LABEL_STYLE
                      }`}
                    >
                      {card.label}
                    </span>
                  </div>
                </div>
              ))}

              {/* Add card inline form */}
              {addingTo === col.id ? (
                <div className="bg-ink-2 border border-accent rounded-[2px] p-3 flex flex-col gap-2">
                  <input
                    autoFocus
                    placeholder="Card title…"
                    value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") submitNewCard(col.id);
                      if (e.key === "Escape") setAddingTo(null);
                    }}
                    className="w-full bg-ink-2 text-paper text-sm rounded-[2px] px-2 py-1.5 outline-none border border-line focus:border-accent placeholder-faint"
                  />
                  <div className="flex gap-2">
                    <select
                      value={form.priority}
                      onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value as Priority }))}
                      className="flex-1 bg-ink-2 text-paper text-xs rounded-[2px] px-2 py-1.5 outline-none border border-line"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                    <select
                      value={form.label}
                      onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                      className="flex-1 bg-ink-2 text-paper text-xs rounded-[2px] px-2 py-1.5 outline-none border border-line"
                    >
                      {AVAILABLE_LABELS.map((l) => (
                        <option key={l} value={l}>{l}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => submitNewCard(col.id)}
                      className="flex-1 py-1.5 rounded-[2px] text-xs font-semibold bg-accent hover:bg-accent text-paper transition-colors"
                    >
                      Add card
                    </button>
                    <button
                      onClick={() => setAddingTo(null)}
                      className="px-3 py-1.5 rounded-[2px] text-xs font-semibold bg-ink-2 hover:bg-line-strong text-paper/85 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => openAddCard(col.id)}
                  className="mt-1 w-full py-2 rounded-[2px] border border-dashed border-line hover:border-line-strong text-faint hover:text-muted text-sm transition-colors"
                >
                  + Add card
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-faint text-center">
        Drag &amp; drop cards between columns · Click <span className="font-mono">+</span> to add · Hover a card to edit or delete
      </p>
    </div>
  );
}
