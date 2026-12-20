"use client";

import { useId, useRef } from "react";
import { DownloadIcon } from "@/components/DownloadIcon";
import type { CvResources } from "@/data/portfolio";
import type { PortfolioLocaleContent } from "@/data/portfolio";

type CvActionButtonProps = {
  className: string;
  copy: PortfolioLocaleContent["copy"]["cvDialog"];
  cv: CvResources;
  label: string;
};

export function CvActionButton({
  className,
  copy,
  cv,
  label,
}: CvActionButtonProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const titleId = `${dialogId}-title`;
  const descriptionId = `${dialogId}-description`;

  const closeDialog = () => dialogRef.current?.close();

  return (
    <>
      <button
        aria-controls={dialogId}
        aria-haspopup="dialog"
        className={className}
        onClick={() => dialogRef.current?.showModal()}
        type="button"
      >
        <DownloadIcon />
        {label}
      </button>

      <dialog
        aria-describedby={descriptionId}
        aria-labelledby={titleId}
        className="cv-action-dialog m-auto max-h-[90vh] w-11/12 max-w-lg overflow-y-auto rounded-3xl border border-[#75B6FE]/25 bg-[#151F2F] p-0 text-white shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
        id={dialogId}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            closeDialog();
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDialog();
          }
        }}
        onCancel={closeDialog}
        ref={dialogRef}
      >
        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#75B6FE]">
                {copy.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight" id={titleId}>
                {copy.title}
              </h2>
            </div>
            <button
              aria-label={copy.close}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 text-zinc-300 transition-colors hover:border-[#75B6FE]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#75B6FE]"
              onClick={closeDialog}
              type="button"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-zinc-300" id={descriptionId}>
            {copy.description}
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#4935A8] px-4 text-sm font-bold text-white transition-all duration-200 hover:scale-105 hover:brightness-105 hover:bg-[#5845AA] hover:shadow-[0_6px_16px_rgba(90,69,199,0.28),0_0_8px_rgba(90,69,199,0.16)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE]"
              download={cv.fileName}
              href={cv.path}
              onClick={closeDialog}
            >
              <DownloadIcon />
              {copy.downloadPdf}
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#75B6FE]/40 bg-[#0F0E17] px-4 text-sm font-bold text-white transition-colors hover:border-[#75B6FE] hover:bg-[#19263A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#75B6FE]"
              href={cv.driveUrl}
              onClick={closeDialog}
              rel="noreferrer"
              target="_blank"
            >
              {copy.openDrive}
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M14 4h6v6m-11 4L20 4M18 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h6" />
              </svg>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
