import React from "react";
import { useTranslation } from "../i18n/I18nContext";
import type { FastRecord, FastingPattern } from "../types/fasting";

export interface HistoryItemRowProps {
  record: FastRecord;
  isEditing: boolean;
  editStart: string;
  editEnd: string;
  editPattern: FastingPattern;
  formattedDate: string;
  formattedTimeRange: string;
  formattedDuration: string;
  onStartEdit: (record: FastRecord) => void;
  onCancelEdit: () => void;
  onSaveEdit: (record: FastRecord) => void;
  onEditStartChange: (val: string) => void;
  onEditEndChange: (val: string) => void;
  onEditPatternChange: (pattern: FastingPattern) => void;
  onRequestDelete: (id: string) => void;
}

export function HistoryItemRow({
  record,
  isEditing,
  editStart,
  editEnd,
  editPattern,
  formattedDate,
  formattedTimeRange,
  formattedDuration,
  onStartEdit,
  onCancelEdit,
  onSaveEdit,
  onEditStartChange,
  onEditEndChange,
  onEditPatternChange,
  onRequestDelete,
}: HistoryItemRowProps) {
  const { t } = useTranslation();

  return (
    <div className="history-item">
      <div className="history-item-header">
        <span className="history-item-date">{formattedDate}</span>
        <span className="history-item-time">{formattedTimeRange}</span>
      </div>

      <div className="history-item-main">
        <span className="history-badge">{record.pattern}</span>
        <span className="history-duration">{formattedDuration}</span>
        <span
          className={`history-status-dot ${
            record.completed ? "completed" : "partial"
          }`}
          title={record.completed ? t("status.done") : t("status.missed")}
        />

        <div className="history-item-actions">
          <button
            type="button"
            className="history-action-btn"
            title="Edit record"
            aria-label="Edit record"
            onClick={() => onStartEdit(record)}
          >
            ✏️
          </button>

          <button
            type="button"
            className="history-action-btn"
            title="Delete record"
            aria-label="Delete record"
            onClick={() => onRequestDelete(record.id)}
          >
            🗑️
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="history-edit-box">
          <div className="history-edit-inputs">
            <div className="history-edit-field">
              <label htmlFor={`edit-start-${record.id}`}>{t("confirm.start")}</label>
              <input
                id={`edit-start-${record.id}`}
                type="datetime-local"
                value={editStart}
                onChange={(e) => onEditStartChange(e.target.value)}
                aria-label={t("confirm.start")}
              />
            </div>
            <div className="history-edit-field">
              <label htmlFor={`edit-end-${record.id}`}>{t("confirm.end")}</label>
              <input
                id={`edit-end-${record.id}`}
                type="datetime-local"
                value={editEnd}
                onChange={(e) => onEditEndChange(e.target.value)}
                aria-label={t("confirm.end")}
              />
            </div>
            <div className="history-edit-field">
              <label htmlFor={`edit-pattern-${record.id}`}>{t("confirm.pattern")}</label>
              <select
                id={`edit-pattern-${record.id}`}
                value={editPattern}
                onChange={(e) =>
                  onEditPatternChange(e.target.value as FastingPattern)
                }
                aria-label={t("confirm.pattern")}
              >
                <option value="16:8">16:8</option>
                <option value="5:2">5:2</option>
                <option value="OMAD">OMAD</option>
                <option value="Custom">Custom</option>
              </select>
            </div>
          </div>
          <div className="history-edit-buttons">
            <button
              type="button"
              className="history-edit-btn"
              onClick={onCancelEdit}
            >
              {t("delete.cancel")}
            </button>
            <button
              type="button"
              className="history-edit-btn save"
              onClick={() => onSaveEdit(record)}
            >
              {t("profile.save")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
