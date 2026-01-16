import * as React from "react";
import type {
  Incident,
  IncidentSeverity,
  IncidentStatus,
  User,
} from "../../../../api";
import TextField from "../ui/TextField.tsx";
import TextAreaField from "../ui/TextAreaField.tsx";
import SelectField from "../ui/SelectField.tsx";
import Button from "../ui/Button.tsx";

import {
  type Mode,
  type FormState,
  DESCRIPTION_MAX,
  copy,
  severityOptions,
  statusOptions,
  getAssigneeOptions,
  getInitialState,
  validate,
  buildPatch,
} from "./IncidentUpsertModal.model";

import {
  overlayBase,
  panelBase,
  chipBase,
} from "../../classes/IncidentUpsertModalClasses.ts";

type Props = {
  isOpen: boolean;
  mode: Mode;
  users: User[];
  incident?: Incident;
  isSubmitting: boolean;
  errorMessage: string | null;
  onClose: () => void;

  onCreate: (payload: {
    title: string;
    description: string;
    severity: IncidentSeverity;
    assigneeId: string | null;
  }) => void;

  onUpdate: (args: {
    id: string;
    patch: Partial<
      Pick<
        Incident,
        "title" | "description" | "severity" | "assigneeId" | "status"
      >
    >;
  }) => void;
};

const IncidentUpsertModal = ({
  isOpen,
  mode,
  users,
  incident,
  isSubmitting,
  errorMessage,
  onClose,
  onCreate,
  onUpdate,
}: Props) => {
  const titleRef = React.useRef<HTMLInputElement>(null);

  const [state, setState] = React.useState<FormState>(() =>
    getInitialState(mode, incident),
  );
  const [initial, setInitial] = React.useState<FormState>(() =>
    getInitialState(mode, incident),
  );

  const [submitAttempted, setSubmitAttempted] = React.useState(false);
  const [touched, setTouched] = React.useState({
    title: false,
    description: false,
    assigneeId: false,
  });

  const updateState = React.useCallback((patch: Partial<FormState>) => {
    setState((s) => ({ ...s, ...patch }));
  }, []);

  const change = React.useMemo(() => {
    return {
      title: (next: string) => updateState({ title: next }),
      description: (next: string) => updateState({ description: next }),
      status: (next: IncidentStatus) => updateState({ status: next }),
      severity: (next: IncidentSeverity) => updateState({ severity: next }),
      assigneeId: (next: string) =>
        updateState({ assigneeId: next ? next : null }),
    };
  }, [updateState]);

  const markTouched = React.useCallback((key: keyof typeof touched) => {
    setTouched((t) => ({ ...t, [key]: true }));
  }, []);

  React.useEffect(() => {
    if (!isOpen) return;

    const next = getInitialState(mode, incident);
    setState(next);
    setInitial(next);

    setTouched({ title: false, description: false, assigneeId: false });
    setSubmitAttempted(false);

    requestAnimationFrame(() => titleRef.current?.focus());
  }, [isOpen, mode, incident]);

  React.useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  if (mode === "edit" && !incident) {
    return (
      <div
        className={overlayBase}
        role="dialog"
        aria-modal="true"
        aria-label="Edit incident"
      >
        <div className={panelBase} role="document">
          <div className="px-6 py-5">
            <div
              role="alert"
              className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {copy.missingIncident}
            </div>
            <div className="mt-4 flex justify-end">
              <Button variant="secondary" name="Close" onClick={onClose} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { titleError, descriptionError, assigneeError } = validate(mode, state);

  const showTitleError = submitAttempted || touched.title ? titleError : null;
  const showDescError =
    submitAttempted || touched.description ? descriptionError : null;
  const showAssigneeError =
    submitAttempted || touched.assigneeId ? assigneeError : null;

  const hasErrors =
    Boolean(titleError) || Boolean(descriptionError) || Boolean(assigneeError);

  const assigneeOptions = getAssigneeOptions(mode, users);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setTouched({ title: true, description: true, assigneeId: true });

    if (hasErrors) return;

    if (mode === "create") {
      onCreate({
        title: state.title.trim(),
        description: state.description,
        severity: state.severity,
        assigneeId: state.assigneeId,
      });
      return;
    }

    const patch = buildPatch(initial, state);
    if (Object.keys(patch).length === 0) {
      onClose();
      return;
    }

    onUpdate({ id: incident!.id, patch });
  };

  const isEdit = mode === "edit";
  const titleText = isEdit ? "Edit incident" : "New incident";
  const chipText = isEdit ? "Edit" : "Create";
  const primaryCta = isSubmitting
    ? "Saving..."
    : isEdit
      ? "Save changes"
      : "Add incident";

  const patch = isEdit ? buildPatch(initial, state) : null;
  const isDirty = isEdit ? Object.keys(patch ?? {}).length > 0 : true;

  return (
    <div
      className={overlayBase}
      role="dialog"
      aria-modal="true"
      aria-label={titleText}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={panelBase} role="document">
        <form onSubmit={handleSubmit} noValidate>
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="truncate text-xl font-semibold text-danskebank-primary">
                  {titleText}
                </h2>
                <span className={chipBase}>{chipText}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">
                {isEdit ? copy.editSubtitle : copy.createSubtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              disabled={isSubmitting}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-danskebank-accent/30 disabled:cursor-not-allowed disabled:opacity-60"
            >
              ✕
            </button>
          </div>

          <div className="px-6 py-5">
            {errorMessage && (
              <div
                role="alert"
                className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2 flex flex-col gap-4">
                <TextField
                  ref={titleRef}
                  id="incident-title"
                  label="Title"
                  value={state.title}
                  onChange={change.title}
                  onBlur={() => markTouched("title")}
                  placeholder="Database connection timeout"
                  error={showTitleError}
                  disabled={isSubmitting}
                  required
                />

                {isEdit && (
                  <SelectField
                    id="incident-status"
                    label="Status"
                    value={state.status}
                    onChange={change.status}
                    options={statusOptions}
                    disabled={isSubmitting}
                    required
                  />
                )}
              </div>

              <SelectField
                id="incident-severity"
                label="Severity"
                value={state.severity}
                onChange={change.severity}
                options={severityOptions}
                disabled={isSubmitting}
                required
              />

              <SelectField
                id="incident-assignee"
                label="Assignee"
                value={state.assigneeId ?? ""}
                onChange={change.assigneeId}
                onBlur={() => markTouched("assigneeId")}
                options={assigneeOptions}
                error={showAssigneeError}
                disabled={isSubmitting}
                required={!isEdit}
              />

              <div className="sm:col-span-2">
                <TextAreaField
                  id="incident-description"
                  label="Description"
                  value={state.description}
                  onChange={change.description}
                  onBlur={() => markTouched("description")}
                  placeholder="What happened, impact, notes..."
                  helperText={copy.descriptionHelper(DESCRIPTION_MAX)}
                  error={showDescError}
                  disabled={isSubmitting}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-slate-200 bg-white px-6 py-4 sm:flex-row sm:justify-end sm:gap-3">
            <Button
              variant="secondary"
              name="Cancel"
              onClick={onClose}
              disabled={isSubmitting}
              type="button"
            />
            <Button
              variant="primary"
              name={primaryCta}
              disabled={isSubmitting || hasErrors || (isEdit && !isDirty)}
              type="submit"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default IncidentUpsertModal;
