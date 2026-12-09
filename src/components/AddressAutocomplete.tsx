import { useEffect, useRef, useState } from 'react';

interface Suggestion {
  id: string;
  label: string;
}

interface AddressAutocompleteProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  ariaLabel: string;
  required?: boolean;
  className?: string;
}

// DFW Metroplex center — biases results toward the service area
const DFW_LAT = 32.85;
const DFW_LON = -97.0;

function formatFeature(f: any): Suggestion | null {
  const p = f?.properties;
  if (!p) return null;
  const parts: string[] = [];
  const line1 = [p.housenumber, p.street].filter(Boolean).join(' ') || p.name;
  if (line1) parts.push(line1);
  if (p.city && p.city !== line1) parts.push(p.city);
  if (p.state) parts.push(p.state);
  if (p.postcode) parts.push(p.postcode);
  const label = parts.join(', ');
  if (!label) return null;
  return { id: `${p.osm_type ?? ''}${p.osm_id ?? label}`, label };
}

export function AddressAutocomplete({
  value,
  onChange,
  placeholder,
  ariaLabel,
  required,
  className,
}: AddressAutocompleteProps) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  const requestSeq = useRef(0);
  const skipNextFetch = useRef(false);
  const listboxId = useRef(
    `address-listbox-${Math.random().toString(36).slice(2, 9)}`,
  ).current;

  useEffect(() => {
    if (skipNextFetch.current) {
      skipNextFetch.current = false;
      return;
    }
    if (value.trim().length < 3) {
      abortRef.current?.abort();
      setSuggestions([]);
      setOpen(false);
      return;
    }
    // Invalidate any in-flight request for the previous value immediately
    abortRef.current?.abort();
    const seq = ++requestSeq.current;
    const controller = new AbortController();
    abortRef.current = controller;

    const timer = setTimeout(async () => {
      try {
        const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(
          value,
        )}&limit=6&lat=${DFW_LAT}&lon=${DFW_LON}&lang=en`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok || seq !== requestSeq.current) return;
        const data = await res.json();
        if (seq !== requestSeq.current) return; // stale response guard
        const seen = new Set<string>();
        const items: Suggestion[] = [];
        for (const f of data.features ?? []) {
          const s = formatFeature(f);
          if (s && !seen.has(s.label)) {
            seen.add(s.label);
            items.push(s);
          }
        }
        setSuggestions(items);
        setOpen(items.length > 0);
        setHighlighted(-1);
      } catch {
        // network error or aborted — silently skip suggestions
      }
    }, 300);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [value]);

  // Abort any in-flight request on unmount
  useEffect(() => () => abortRef.current?.abort(), []);

  // Close on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const select = (s: Suggestion) => {
    skipNextFetch.current = true;
    onChange(s.label);
    setOpen(false);
    setSuggestions([]);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlighted(0);
      } else {
        setHighlighted((h) => (h + 1) % suggestions.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setOpen(true);
        setHighlighted(suggestions.length - 1);
      } else {
        setHighlighted((h) => (h <= 0 ? suggestions.length - 1 : h - 1));
      }
    } else if (e.key === 'Enter' && open && highlighted >= 0) {
      e.preventDefault();
      select(suggestions[highlighted]);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <input
        type="text"
        required={required}
        aria-label={ariaLabel}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-expanded={open}
        aria-autocomplete="list"
        aria-controls={listboxId}
        aria-activedescendant={
          open && highlighted >= 0 ? `${listboxId}-opt-${highlighted}` : undefined
        }
        className={className}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onFocus={() => suggestions.length > 0 && setOpen(true)}
      />
      {open && (
        <ul
          role="listbox"
          id={listboxId}
          className="absolute left-0 right-0 top-full mt-3 z-50 bg-[#161616]/95 backdrop-blur-xl border border-[#C9A84C]/25 rounded-2xl overflow-hidden shadow-2xl shadow-black/80 min-w-[260px]"
        >
          {suggestions.map((s, i) => (
            <li
              key={s.id}
              id={`${listboxId}-opt-${i}`}
              role="option"
              aria-selected={i === highlighted}
            >
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  select(s);
                }}
                onMouseEnter={() => setHighlighted(i)}
                className={`w-full text-left px-4 py-3 text-sm transition-colors ${
                  i === highlighted
                    ? 'bg-[#C9A84C]/15 text-white'
                    : 'text-white/80'
                }`}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
