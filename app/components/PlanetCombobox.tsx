import {
  Combobox,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
} from "@headlessui/react";
import { useQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import type React from "react";
import { useCallback, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type PlanetComboboxProps = {
  id: string;
  placeholder: string;
  value: string;
  planetOptions: string[];
  onChange: (value: string) => void;
  compact: boolean;
  extraOptions?: React.ReactNode;
};

const OPTION_CLASS = (focus: boolean) =>
  `px-4 py-2 cursor-pointer text-white ${focus ? "bg-blue-600" : "bg-transparent"}`;

export const PlanetCombobox = ({
  id,
  placeholder,
  value,
  planetOptions,
  onChange,
  compact,
  extraOptions,
}: PlanetComboboxProps) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastValid = useRef(value);
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const divRef = useRef<HTMLDivElement>(null);
  const parentRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(
    () =>
      planetOptions
        .filter((p) => p.toLowerCase().includes(query.toLowerCase()))
        .sort(),
    [query, planetOptions],
  );

  const rowVirtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 40,
    overscan: 5,
  });

  const handleSelect = (selected: string | null) => {
    if (!selected) {
      onChange("");
      setQuery("");
      lastValid.current = "";
      return;
    }
    onChange(selected);
    setQuery(selected);
    lastValid.current = selected;
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    onChange("");
    setQuery("");
    lastValid.current = "";
    inputRef.current?.focus();
  };

  const commonComboBoxClasses =
    "border-2 border-white rounded-xl bg-white/10 backdrop-blur-sm text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:bg-white/20 transition-all w-full";

  return (
    <Combobox value={value} onChange={handleSelect}>
      <div className="">
        <div className="flex flex-row">
          <ComboboxInput
            ref={inputRef}
            id={id}
            placeholder={placeholder}
            className={
              commonComboBoxClasses +
              (compact
                ? " px-4 py-2 pr-10 text-sm max-w-fit"
                : " px-6 py-4 pr-12 text-lg")
            }
            autoComplete="off"
            value={value}
            onChange={(e) => {
              setQuery(e.target.value);
              onChange(e.target.value);
              setIsOpen(true);
            }}
            onFocus={(e) => {
              setIsOpen(true);
              e.target.select();
            }}
            onBlur={() => {
              setTimeout(() => {
                setIsOpen(false);
                onChange(lastValid.current);
                setQuery(lastValid.current);
              }, 200);
            }}
          />

          {value && (
            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
              onMouseDown={handleClear}
            >
              ✕
            </button>
          )}
        </div>

        <div ref={divRef}></div>
        {isOpen &&
          (filtered.length > 0 || extraOptions) &&
          createPortal(
            <ComboboxOptions
              static
              ref={parentRef}
              className="absolute z-20 mt-2 w-full rounded-xl border border-white/10 bg-black/10 backdrop-blur-sm shadow-lg max-h-64 overflow-auto"
              style={{
                top: divRef.current?.getBoundingClientRect().top,
                left: divRef.current?.getBoundingClientRect().left,
                right: divRef.current?.getBoundingClientRect().right,
                width: divRef.current?.getBoundingClientRect().width,
              }}
            >
              {extraOptions}
              <div
                style={{
                  height: `${rowVirtualizer.getTotalSize()}px`,
                  width: "100%",
                  position: "relative",
                }}
              >
                {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                  const planet = filtered[virtualRow.index];
                  return (
                    <ComboboxOption
                      key={virtualRow.key}
                      value={planet}
                      style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: `${virtualRow.size}px`,
                        transform: `translateY(${virtualRow.start}px)`,
                      }}
                      className={({ focus }) => OPTION_CLASS(focus)}
                    >
                      {planet}
                    </ComboboxOption>
                  );
                })}
              </div>
            </ComboboxOptions>,
            document.body,
          )}
      </div>
    </Combobox>
  );
};
