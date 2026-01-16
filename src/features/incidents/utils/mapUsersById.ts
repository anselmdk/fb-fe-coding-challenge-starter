import type { User } from "../../../api";

export const mapUsersById = (users: User[] | undefined): Map<string, User> => {
  const map = new Map<string, User>();
  users?.forEach((u) => map.set(u.id, u));
  return map;
};
