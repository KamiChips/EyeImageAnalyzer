import { useEffect, useState } from "react";
import { Button, Stack } from "@mui/material";
import ReusableTable from "./ReusableTable";
import {
  getAllUnactiveUsers,
  activateUser,
} from '../../services/userService';

interface PendingUser {
  user_id: string;
  name: string;
  lastname: string;
  email: string;
  active: boolean;
}

export default function PendingUsersPage() {
  const [rows, setRows] = useState<PendingUser[]>([]);
  const [loadingIds, setLoadingIds] = useState<string[]>([]);

  const load = async () => {
    try {
      const res = await getAllUnactiveUsers();
      const users = res.data.data || [];
      setRows(users);
    } catch (error) {
      console.error("Error cargando usuarios inactivos:", error);
      setRows([]);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleApprove = async (userId: string) => {
    setLoadingIds((prev) => [...prev, userId]);
    try {
      await activateUser(userId);
      setRows((prev) => prev.filter((u) => u.user_id !== userId));
    } catch (error: any) {
      console.error("Error aprobando usuario:", error);
      alert(error.response?.data?.message || "Error al activar el usuario");
    } finally {
      setLoadingIds((prev) => prev.filter((id) => id !== userId));
    }
  };

  const handleDeny = async (userId: string) => {
    if (!confirm("¿Estás seguro de que deseas denegar este usuario?")) {
      return;
    }
    setRows((prev) => prev.filter((u) => u.user_id !== userId));
  };

  const columns = [
    { id: "name", label: "Name", minWidth: 120 },
    { id: "lastname", label: "Last Name", minWidth: 120 },
    { id: "email", label: "Email", minWidth: 200 },
  ] as const;

  return (
    <ReusableTable
      title="Pending Users"
      columns={columns}
      rows={rows}
      searchableField="name"
      actionColumn={(row) => {
        const isLoading = loadingIds.includes(row.user_id);
        return (
          <Stack direction="row" spacing={1}>
            <Button
              color="success"
              variant="contained"
              size="small"
              disabled={isLoading}
              onClick={() => handleApprove(row.user_id)}
            >
              {isLoading ? "Aprobando..." : "Aprobar"}
            </Button>
            <Button
              color="error"
              variant="outlined"
              size="small"
              disabled={isLoading}
              onClick={() => handleDeny(row.user_id)}
            >
              Denegar
            </Button>
          </Stack>
        );
      }}
    />
  );
}