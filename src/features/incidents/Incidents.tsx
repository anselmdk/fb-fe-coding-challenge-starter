import * as React from "react";

import {
  useIncidentsQuery,
  useUsersQuery,
  useCreateIncidentMutation,
  useUpdateIncidentMutation,
  useDeleteIncidentMutation,
} from "../api/incidents.queries";

import IncidentList from "./components/incident-list/IncidentList";
import IncidentFilters from "./components/incident-filters/IncidentFilters";
import LoadingSpinner from "./components/ui/LoadingSpinner.tsx";
import { useIncidentListViewModel } from "./hooks/useIncidentListViewModel";
import ActionButton from "./components/ui/ActionButton.tsx";
import IncidentUpsertModal from "./components/modal/IncidentUpsertModal";

import Toast from "../incidents/components/ui/Toast.tsx";
import Pagination from "../incidents/components/ui/Pagination";
import { useToast } from "./hooks/useToast";
import { usePagination } from "./hooks/usePagination";

import type { Incident } from "../../api";
import type {
  CreateIncidentPayload,
  UpdateIncidentArgs,
} from "../api/incidents.client";

type ModalState = {
  isOpen: boolean;
  mode: "create" | "edit";
  incident: Incident | null;
};

const Incidents = () => {
  const { data: incidents, isLoading, error } = useIncidentsQuery();
  const { data: users } = useUsersQuery();

  const vm = useIncidentListViewModel({ incidents, users });

  const createMutation = useCreateIncidentMutation();
  const updateMutation = useUpdateIncidentMutation();
  const deleteMutation = useDeleteIncidentMutation();

  const { toast, showToast } = useToast(3000);

  const [modal, setModal] = React.useState<ModalState>({
    isOpen: false,
    mode: "create",
    incident: null,
  });

  const openCreate = React.useCallback(() => {
    setModal({ isOpen: true, mode: "create", incident: null });
  }, []);

  const openEdit = React.useCallback((inc: Incident) => {
    setModal({ isOpen: true, mode: "edit", incident: inc });
  }, []);

  const closeModal = React.useCallback(() => {
    setModal((m) => ({ ...m, isOpen: false }));
  }, []);

  const isSubmitting =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;

  const errorMessage =
    createMutation.error?.message ??
    updateMutation.error?.message ??
    deleteMutation.error?.message ??
    null;

  const handleCreate = React.useCallback(
    (payload: CreateIncidentPayload) => {
      createMutation.mutate(payload, {
        onSuccess: () => {
          closeModal();
          showToast("Successfully created");
        },
      });
    },
    [createMutation, closeModal, showToast],
  );

  const handleUpdate = React.useCallback(
    (args: UpdateIncidentArgs) => {
      updateMutation.mutate(args, {
        onSuccess: () => {
          closeModal();
          showToast("Successfully updated");
        },
      });
    },
    [updateMutation, closeModal, showToast],
  );

  const handleDelete = React.useCallback(
    (inc: Incident) => {
      deleteMutation.mutate(inc.id, {
        onSuccess: () => showToast("Successfully deleted"),
      });
    },
    [deleteMutation, showToast],
  );

  const pagination = usePagination(vm.filteredIncidents, 10, vm.filters);

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200 bg-white px-6 py-4">
        <h1 className="text-2xl font-semibold text-danskebank-primary">
          Team Incident Dashboard - Starter Project
        </h1>
      </header>

      <main className="mx-auto max-w-5xl py-6">
        <div className="rounded-lg border border-slate-200 bg-white">
          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="p-6 text-red-600">Failed to load incidents</div>
          ) : (
            <>
              <div className="flex flex-col gap-3 border-b border-slate-200 px-4 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-6">
                <div className="min-w-0 flex-1">
                  <IncidentFilters
                    value={vm.filters}
                    onChange={vm.setFilters}
                    statusOptions={vm.statusOptions}
                    severityOptions={vm.severityOptions}
                    assigneeOptions={vm.assigneeOptions}
                  />
                </div>

                <ActionButton name="New incident" onClick={openCreate} />
              </div>

              <IncidentList
                incidents={pagination.pageItems}
                usersById={vm.usersById}
                onEdit={openEdit}
                onDelete={handleDelete}
              />

              <Pagination
                page={pagination.page}
                totalPages={pagination.totalPages}
                totalItems={pagination.totalItems}
                onPrev={pagination.prev}
                onNext={pagination.next}
              />
            </>
          )}
        </div>
      </main>

      <IncidentUpsertModal
        isOpen={modal.isOpen}
        mode={modal.mode}
        incident={
          modal.mode === "edit" ? (modal.incident ?? undefined) : undefined
        }
        users={users ?? []}
        isSubmitting={isSubmitting}
        errorMessage={errorMessage}
        onClose={closeModal}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
      />

      {toast ? <Toast message={toast} /> : null}
    </div>
  );
};

export default Incidents;
