import { useEffect, useState } from "react";
import { Button, Stack } from "@mui/material";
import ReusableTable from "./ReusableTable";
import {
  getAllUnactiveUsers,
  activateUser,
} from '../../services/userService';
import { assignRoleToUser, getUserRoles } from "../../services/userRoleService";

interface PendingUser {
  user_id: string;
  name: string;
  lastname: string;
  email: string;
  requestedRole?: string;
}

export default function PendingUsersPage() {
  const [rows, setRows] = useState<PendingUser[]>([]);
  const [loadingIds, setLoadingIds] = useState<string[]>([]);

  const load = async () => {
    try {
      const res = await getAllUnactiveUsers();
      const users = res.data;

      // Obtener roles solicitados de cada usuario
      const usersWithRoles: PendingUser[] = await Promise.all(
        users.map(async (user: any) => {
          const rolesRes = await getUserRoles(user.user_id);
          // Suponiendo que el primer rol es el solicitado
          const requestedRole = rolesRes.data[0]?.role_name || "N/A";
          return { ...user, requestedRole };
        })
      );

      setRows(usersWithRoles);
    } catch (error) {
      console.error("Error cargando usuarios inactivos:", error);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleApprove = async (userId: string, roleName: string) => {
    setLoadingIds((prev) => [...prev, userId]);
    try {
      await activateUser(userId);
      // Asignar rol solicitado
      await assignRoleToUser({ userId, roleName });
      setRows((prev) => prev.filter((u) => u.user_id !== userId));
    } catch (error) {
      console.error("Error aprobando usuario:", error);
    } finally {
      setLoadingIds((prev) => prev.filter((id) => id !== userId));
    }
  };

  const handleDeny = async (userId: string) => {
    setLoadingIds((prev) => [...prev, userId]);
    try {
      // Solo eliminar de la tabla local, no activar
      setRows((prev) => prev.filter((u) => u.user_id !== userId));
    } catch (error) {
      console.error("Error denegando usuario:", error);
    } finally {
      setLoadingIds((prev) => prev.filter((id) => id !== userId));
    }
  };

  const columns = [
    { id: "name", label: "Name", minWidth: 120 },
    { id: "lastname", label: "Last Name", minWidth: 120 },
    { id: "email", label: "Email", minWidth: 150 },
    { id: "requestedRole", label: "Requested Role", minWidth: 150 },
  ] as const;

  return (
    <ReusableTable
      title="Pending Users"
      columns={columns}
      rows={rows ?? []}
      searchableField="name"
      actionColumn={(row) => {
        const isLoading = loadingIds.includes(row.user_id);
        return (
          <Stack direction="row" spacing={1}>
            <Button
              color="success"
              variant="contained"
              disabled={isLoading}
              onClick={() => handleApprove(row.user_id, row.requestedRole!)}
            >
              Approve
            </Button>
            <Button
              color="error"
              variant="outlined"
              disabled={isLoading}
              onClick={() => handleDeny(row.user_id)}
            >
              Deny
            </Button>
          </Stack>
        );
      }}
    />
  );
}
