import { useLayoutEffect, useRef, useState } from "react";
import "./styles/BranchedMenu.css";

export type BranchedMenuItem = {
  label: string;
  value?: string;
  children?: { value: string; label: string }[];
};

type BranchedMenuProps = {
  items: BranchedMenuItem[];
  defaultOpen?: number[];
  defaultActive?: string;
  width?: number;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
};

const PAD = 6;
const MARK = 16;

export default function BranchedMenu({
  items,
  defaultOpen = [0],
  defaultActive = "",
  width = 560,
  rowHeight = 30,
  indent = 190,
  trunk = 14,
  radius = 9,
  lineWidth = 1.5,
}: BranchedMenuProps) {
  const [open, setOpen] = useState(() => new Set(defaultOpen));
  const [active, setActive] = useState(() => defaultActive || items.find((item, i) => item.children && defaultOpen.includes(i))?.children?.[0]?.value || "");
  const navRef = useRef<HTMLElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement>(null);

  const activeSection = items.findIndex(item => item.children?.some(child => child.value === active));
  const markerShown = activeSection >= 0 && open.has(activeSection);

  useLayoutEffect(() => {
    const marker = markerRef.current;
    const head = heads.current[activeSection];
    if (!marker) return;
    marker.style.transition = "none";
    if (markerShown && head) marker.style.top = `${head.offsetTop + (head.offsetHeight - MARK) / 2}px`;
    marker.toggleAttribute("data-on", Boolean(markerShown && head));
    void marker.offsetHeight;
    marker.style.transition = "";
    const observer = new ResizeObserver(() => {
      const current = heads.current[activeSection];
      if (marker && markerShown && current) marker.style.top = `${current.offsetTop + (current.offsetHeight - MARK) / 2}px`;
    });
    if (navRef.current) observer.observe(navRef.current);
    return () => observer.disconnect();
  }, [activeSection, markerShown, items]);

  const toggle = (index: number) => setOpen(previous => {
    const next = new Set(previous);
    if (next.has(index)) next.delete(index);
    else next.add(index);
    return next;
  });

  const r = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const rowY = (index: number) => PAD + index * rowHeight + rowHeight / 2;
  const branch = (index: number) => `M ${trunk} ${rowY(index) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(index)} H ${endX}`;
  const reach = (index: number) => `M ${trunk} 0 V ${rowY(index) - r} A ${r} ${r} 0 0 0 ${trunk + r} ${rowY(index)} H ${endX}`;
  const pathLength = (index: number) => rowY(index) - r + (Math.PI * r) / 2 + (endX - trunk - r);

  return (
    <nav
      ref={navRef}
      className="branched-menu"
      style={{
        "--bm-w": `${width}px`,
        "--bm-row": `${rowHeight}px`,
        "--bm-indent": `${indent}px`,
        "--bm-line-w": lineWidth,
      } as React.CSSProperties}
      aria-label="Skills and technologies"
    >
      <span ref={markerRef} className="branched-menu__marker" aria-hidden="true" />
      {items.map((item, index) => {
        const children = item.children;
        const isOpen = Boolean(children && open.has(index));
        const bodyHeight = children ? PAD * 2 + children.length * rowHeight : 0;
        return (
          <div key={item.value || item.label} className="branched-menu__section" data-open={isOpen ? "" : undefined}>
            <button
              ref={element => { heads.current[index] = element; }}
              type="button"
              className="branched-menu__head"
              aria-expanded={children ? isOpen : undefined}
              onClick={() => children ? toggle(index) : setActive(item.value || item.label)}
            >
              <span className="branched-menu__index">{String(index + 1).padStart(2, "0")}</span>
              {item.label}
              <span className="branched-menu__toggle" aria-hidden="true">{isOpen ? "−" : "+"}</span>
            </button>
            {children && (
              <div className="branched-menu__body">
                <div className="branched-menu__fold">
                  <div className="branched-menu__tree" style={{ height: bodyHeight }}>
                    <svg className="branched-menu__lines" width={indent} height={bodyHeight} aria-hidden="true">
                      <path className="branched-menu__base" d={`M ${trunk} 0 V ${rowY(children.length - 1) - r}`} />
                      {children.map((child, childIndex) => <path key={child.value} className="branched-menu__base" d={branch(childIndex)} />)}
                      {children.map((child, childIndex) => (
                        <path
                          key={child.value}
                          className="branched-menu__reach"
                          d={reach(childIndex)}
                          style={{ strokeDasharray: pathLength(childIndex), strokeDashoffset: child.value === active ? 0 : pathLength(childIndex) }}
                        />
                      ))}
                    </svg>
                    {children.map(child => (
                      <button
                        key={child.value}
                        type="button"
                        className="branched-menu__item"
                        data-active={child.value === active ? "" : undefined}
                        aria-current={child.value === active ? "true" : undefined}
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setActive(child.value)}
                      >
                        {child.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
      <p className="branched-menu__hint">SELECT A CATEGORY · EXPLORE THE TOOLKIT</p>
    </nav>
  );
}
