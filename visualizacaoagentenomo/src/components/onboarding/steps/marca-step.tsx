"use client";

import { useMemo, useState } from "react";
import { ImageIcon, Plus, Type, Upload, X } from "lucide-react";
import { fontCatalog } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export type FontRole = "primaria" | "secundaria";

export type BrandFont = {
  name: string;
  role: FontRole;
};

export type MarcaSubStep =
  | "colors"
  | "fonts"
  | "logo"
  | "icons"
  | "references";

export const MARCA_SUBSTEPS: MarcaSubStep[] = [
  "colors",
  "fonts",
  "logo",
  "icons",
  "references",
];

export type MarcaStepValue = {
  colors: string[];
  fonts: BrandFont[];
  logo: boolean;
  icons: number;
  references: number;
};

type MarcaStepProps = {
  value: MarcaStepValue;
  onChange: (value: MarcaStepValue) => void;
  subStep: MarcaSubStep;
};

const roleLabel: Record<FontRole, string> = {
  primaria: "Primária · títulos",
  secundaria: "Secundária · texto",
};

export function isMarcaSubValid(
  value: MarcaStepValue,
  subStep: MarcaSubStep
): boolean {
  if (subStep === "colors") return value.colors.length >= 2;
  if (subStep === "fonts") {
    return (
      value.fonts.some((f) => f.role === "primaria") &&
      value.fonts.some((f) => f.role === "secundaria")
    );
  }
  if (subStep === "logo") return value.logo;
  if (subStep === "icons") return true;
  if (subStep === "references") return value.references >= 1;
  return false;
}

function normalizeHex(raw: string): string | null {
  const v = raw.trim();
  const withHash = v.startsWith("#") ? v : `#${v}`;
  if (!/^#[0-9A-Fa-f]{6}$/.test(withHash)) return null;
  return withHash.toUpperCase();
}

function DashedAdd({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-white/40 text-white/70 transition-colors hover:border-white hover:text-white"
    >
      <Plus className="h-5 w-5" />
      <span className="text-[11px]">{label}</span>
    </button>
  );
}

export function MarcaStep({ value, onChange, subStep }: MarcaStepProps) {
  const [fontQuery, setFontQuery] = useState("");
  const [fontOpen, setFontOpen] = useState(false);
  const [selectedFont, setSelectedFont] = useState<string | null>(null);
  const [fontRole, setFontRole] = useState<FontRole>("primaria");
  const [colorPanelOpen, setColorPanelOpen] = useState(false);
  const [draftHex, setDraftHex] = useState("#004CFF");
  const [hexInput, setHexInput] = useState("#004CFF");

  const fontResults = useMemo(() => {
    const q = fontQuery.trim().toLowerCase();
    if (!q) return fontCatalog.slice(0, 12);
    return fontCatalog.filter((f) => f.toLowerCase().includes(q)).slice(0, 14);
  }, [fontQuery]);

  function openColorPanel() {
    setDraftHex("#004CFF");
    setHexInput("#004CFF");
    setColorPanelOpen(true);
  }

  function setDraftFromPicker(hex: string) {
    const next = hex.toUpperCase();
    setDraftHex(next);
    setHexInput(next);
  }

  function onHexBlur() {
    const hex = normalizeHex(hexInput);
    if (hex) {
      setDraftHex(hex);
      setHexInput(hex);
    } else {
      setHexInput(draftHex);
    }
  }

  function confirmAddColor() {
    const hex = normalizeHex(hexInput) ?? normalizeHex(draftHex);
    if (!hex) return;
    if (value.colors.some((c) => c.toUpperCase() === hex)) {
      setColorPanelOpen(false);
      return;
    }
    onChange({ ...value, colors: [...value.colors, hex] });
    setColorPanelOpen(false);
  }

  function removeColor(hex: string) {
    onChange({
      ...value,
      colors: value.colors.filter((c) => c !== hex),
    });
  }

  function pickFont(name: string) {
    setSelectedFont(name);
    setFontQuery(name);
    setFontOpen(false);
  }

  function confirmAddFont() {
    const name = (selectedFont ?? fontQuery).trim();
    if (!name) return;
    const match =
      fontCatalog.find((f) => f.toLowerCase() === name.toLowerCase()) ?? name;
    const withoutRole = value.fonts.filter((f) => f.role !== fontRole);
    onChange({
      ...value,
      fonts: [...withoutRole, { name: match, role: fontRole }],
    });
    setFontQuery("");
    setSelectedFont(null);
    setFontOpen(false);
    setFontRole(fontRole === "primaria" ? "secundaria" : "primaria");
  }

  function removeFont(role: FontRole) {
    onChange({
      ...value,
      fonts: value.fonts.filter((f) => f.role !== role),
    });
  }

  if (subStep === "colors") {
    return (
      <div className="mx-auto w-full max-w-md space-y-3 animate-fade-in">
        <p className="text-center text-sm font-medium text-white/70">
          Adicione as cores da sua marca aqui
          <span className="text-white/40"> · mín. 2</span>
        </p>

        <div className="relative flex flex-wrap items-center justify-center gap-3">
          {value.colors.map((hex) => (
            <div key={hex} className="group relative">
              <div
                className="h-12 w-12 rounded-full border-2 border-white/40"
                style={{ background: hex }}
                title={hex}
              />
              <button
                type="button"
                onClick={() => removeColor(hex)}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white opacity-0 group-hover:opacity-100"
                aria-label={`Remover ${hex}`}
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={openColorPanel}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-white/45 text-white/80 hover:border-white hover:text-white"
            aria-label="Abrir seletor de cor"
          >
            <Plus className="h-5 w-5" />
          </button>

          {colorPanelOpen && (
            <div className="absolute left-1/2 top-full z-30 mt-3 w-[min(100%,18rem)] -translate-x-1/2 rounded-2xl border border-white/20 bg-[#003BBF] p-4 shadow-2xl">
              <div className="flex flex-col gap-3">
                <p className="text-center text-xs text-white/60">
                  Preview da cor
                </p>
                <label className="relative block h-12 w-full cursor-pointer overflow-hidden rounded-xl border border-white/25">
                  <span
                    className="absolute inset-0"
                    style={{ background: draftHex }}
                  />
                  <input
                    type="color"
                    value={draftHex}
                    onChange={(e) => setDraftFromPicker(e.target.value)}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </label>
                <input
                  value={hexInput}
                  onChange={(e) => setHexInput(e.target.value)}
                  onBlur={onHexBlur}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      confirmAddColor();
                    }
                    if (e.key === "Escape") setColorPanelOpen(false);
                  }}
                  placeholder="#004CFF"
                  spellCheck={false}
                  className="h-10 w-full rounded-xl border border-white/25 bg-white/10 px-3 text-center font-mono text-sm uppercase text-white outline-none placeholder:text-white/35 focus:border-white"
                />
                <div className="flex w-full gap-2">
                  <button
                    type="button"
                    onClick={() => setColorPanelOpen(false)}
                    className="h-10 flex-1 rounded-xl border border-white/25 text-sm text-white/80 hover:bg-white/10"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={confirmAddColor}
                    className="h-10 flex-1 rounded-xl bg-white text-sm font-medium text-primary hover:bg-white/90"
                  >
                    Adicionar
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (subStep === "fonts") {
    return (
      <div className="relative z-20 mx-auto w-full max-w-md space-y-3 overflow-visible animate-fade-in">
        <div className="flex justify-center gap-2">
          {(["primaria", "secundaria"] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setFontRole(role)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                fontRole === role
                  ? "border-white bg-white text-primary"
                  : "border-white/30 text-white/75 hover:border-white/60"
              )}
            >
              {role === "primaria" ? "Primária (títulos)" : "Secundária (texto)"}
            </button>
          ))}
        </div>

        {value.fonts.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2">
            {value.fonts.map((font) => (
              <span
                key={`${font.role}-${font.name}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white"
              >
                <Type className="h-3 w-3 text-white/60" />
                <span className="text-white/55">
                  {font.role === "primaria" ? "Títulos" : "Texto"}
                </span>
                <span>{font.name}</span>
                <button
                  type="button"
                  onClick={() => removeFont(font.role)}
                  className="rounded-full p-0.5 hover:bg-white/15"
                  aria-label={`Remover ${roleLabel[font.role]}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="relative z-30">
          <div className="flex gap-2">
            <input
              value={fontQuery}
              onChange={(e) => {
                setFontQuery(e.target.value);
                setSelectedFont(null);
                setFontOpen(true);
              }}
              onFocus={() => setFontOpen(true)}
              onClick={() => setFontOpen(true)}
              onBlur={() => {
                window.setTimeout(() => setFontOpen(false), 180);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  confirmAddFont();
                }
                if (e.key === "Escape") setFontOpen(false);
              }}
              placeholder="Buscar fonte..."
              className="h-11 min-w-0 flex-1 rounded-2xl border border-white/25 bg-white/10 px-4 text-sm text-white outline-none placeholder:text-white/35 focus:border-white"
            />
            <button
              type="button"
              onClick={confirmAddFont}
              disabled={!fontQuery.trim() && !selectedFont}
              className="h-11 shrink-0 rounded-2xl bg-white px-4 text-sm font-medium text-primary hover:bg-white/90 disabled:cursor-not-allowed disabled:bg-white/40 disabled:text-primary/50"
            >
              Adicionar
            </button>
          </div>

          {fontOpen && fontResults.length > 0 && (
            <ul className="absolute left-0 right-0 top-full z-40 mt-1 max-h-56 overflow-y-auto rounded-xl border border-white/25 bg-[#003BBF] py-1 shadow-2xl">
              {fontResults.map((font) => {
                const active =
                  selectedFont === font ||
                  fontQuery.toLowerCase() === font.toLowerCase();
                return (
                  <li key={font}>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => pickFont(font)}
                      className={cn(
                        "flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm hover:bg-white/10",
                        active ? "bg-white/15 text-white" : "text-white/90"
                      )}
                      style={{ fontFamily: `"${font}", sans-serif` }}
                    >
                      {font}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    );
  }

  if (subStep === "logo") {
    return (
      <div className="flex flex-col items-center gap-3 animate-fade-in">
        <p className="text-sm font-medium text-white/70">
          Logo da marca
          <span className="text-white/40"> · obrigatório</span>
        </p>
        {value.logo ? (
          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30">
            <Upload className="h-6 w-6 text-white" />
            <span className="mt-1 text-xs text-white/80">Logo ok</span>
          </div>
        ) : (
          <DashedAdd
            label="Subir logo"
            onClick={() => onChange({ ...value, logo: true })}
          />
        )}
      </div>
    );
  }

  if (subStep === "icons") {
    return (
      <div className="flex flex-col items-center gap-3 animate-fade-in">
        <p className="text-sm font-medium text-white/70">
          Ícones da marca
          <span className="text-white/40"> · opcional</span>
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {Array.from({ length: value.icons }).map((_, i) => (
            <div
              key={i}
              className="flex h-20 w-20 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/30"
            >
              <ImageIcon className="h-5 w-5 text-white/80" />
            </div>
          ))}
          <DashedAdd
            label="Ícone"
            onClick={() => onChange({ ...value, icons: value.icons + 1 })}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 animate-fade-in">
      <p className="text-sm font-medium text-white/70">
        Referências visuais
        <span className="text-white/40"> · obrigatório</span>
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        {Array.from({ length: value.references }).map((_, i) => (
          <div
            key={i}
            className="h-20 w-20 rounded-xl bg-gradient-to-br from-white/25 to-white/10 ring-1 ring-white/30"
          />
        ))}
        <DashedAdd
          label="Ref."
          onClick={() =>
            onChange({ ...value, references: value.references + 1 })
          }
        />
      </div>
    </div>
  );
}
