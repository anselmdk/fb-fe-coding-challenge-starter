import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { incidentApi } from "./incidents.client";
import { incidentQueryKeys } from "./incidents.keys";
import type { Incident } from "../../api";
import type {
  CreateIncidentPayload,
  UpdateIncidentArgs,
} from "./incidents.client";

export const useIncidentsQuery = () => {
  return useQuery({
    queryKey: incidentQueryKeys.incidents,
    queryFn: incidentApi.listIncidents,
  });
};

export const useUsersQuery = () => {
  return useQuery({
    queryKey: incidentQueryKeys.users,
    queryFn: incidentApi.listUsers,
  });
};

export const useCreateIncidentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<Incident, Error, CreateIncidentPayload>({
    mutationFn: incidentApi.createIncident,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: incidentQueryKeys.incidents,
      });
    },
  });
};

export const useUpdateIncidentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<Incident, Error, UpdateIncidentArgs>({
    mutationFn: incidentApi.updateIncident,
    onSuccess: async (updated) => {
      queryClient.setQueryData(incidentQueryKeys.incident(updated.id), updated);
      await queryClient.invalidateQueries({
        queryKey: incidentQueryKeys.incidents,
      });
    },
  });
};

export const useDeleteIncidentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: incidentApi.deleteIncident,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: incidentQueryKeys.incidents,
      });
    },
  });
};
