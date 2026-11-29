"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { DiscordMark } from "@/components/icons";
import { cn } from "@/lib/utils";

const DISCORD_HANDLE = "sam_7249";

const chip =
  "inline-flex items-center gap-2.5 py-3.5 pl-4 pr-3 font-mono text-[0.65rem] tracking-[0.1em] uppercase transition-colors sm:text-[0.7rem]";

export function CopyDiscord({ id }: { id?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyHandle() {
    try {
      await navigator.clipboard.writeText(DISCORD_HANDLE);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard can be blocked; the handle stays visible.
    }
  }

  const label = (
    <>
      <DiscordMark aria-hidden="true" className="size-3.5 shrink-0" />
      <span className="sr-only">Discord: </span>
      <span className="normal-case tracking-[0.04em]">{DISCORD_HANDLE}</span>
    </>
  );

  return (
    <div className="inline-flex items-stretch border border-paper/25 transition-colors duration-300 hover:border-paper hover:bg-paper hover:text-ink">
      {id ? (
        <a
          href={`https://discord.com/users/${id}`}
          target="_blank"
          rel="noreferrer noopener"
          title="Open Discord profile"
          className={chip}
        >
          {label}
        </a>
      ) : (
        <span className={chip}>{label}</span>
      )}
      <button
        type="button"
        onClick={copyHandle}
        title={copied ? "Copied" : "Copy Discord handle"}
        aria-label={
          copied
            ? "Discord handle copied"
            : `Copy Discord handle ${DISCORD_HANDLE}`
        }
        className={cn(
          "flex items-center px-3 transition-colors hover:bg-ink/10",
          id && "border-l border-paper/25",
        )}
      >
        {copied ? (
          <Check aria-hidden="true" className="size-3.5 text-signal" />
        ) : (
          <Copy aria-hidden="true" className="size-3.5" />
        )}
        <span aria-live="polite" className="sr-only">
          {copied ? "Copied" : ""}
        </span>
      </button>
    </div>
  );
}
