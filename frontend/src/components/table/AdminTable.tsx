import { useEffect, useState } from "react";
import { Button, Stack } from "@mui/material";
import ReusableTable from "./ReusableTable";
import { approveRequest, denyRequest, getPendingUsers } from "../../services/admin/pendinUsers";

interface PendingUser {
  request_id: string;
  name: string;
  lastname: string;
  email: string;
  role_name: string;
}

export default function PendingUsersPage() {

  const [rows, setRows] = useState<PendingUser[]>([]);

  const load = () => {
    getPendingUsers().then(setRows);
  };

  useEffect(() => {
    load();
  }, []);

  const handleApprove = async (id: string) => {
    await approveRequest(id);
    load();
  };

  const handleDeny = async (id: string) => {
    await denyRequest(id);
    load();
  };

  const columns = [
    { id: "name", label: "Nombre", minWidth: 120 },
    { id: "lastname", label: "Apellido", minWidth: 120 },
    { id: "email", label: "Email", minWidth: 150 },
    { id: "role_name", label: "Rol solicitado", minWidth: 150 },
  ] as const;

  return (
    <ReusableTable
      title="Usuarios Pendientes de Aprobación"
      columns={columns}
      rows={rows ?? []}
      searchableField="name"
      actionColumn={(row) => (
        <Stack direction="row" spacing={1}>
          <Button color="success" variant="contained" onClick={() => handleApprove(row.request_id)}>
            Aceptar
          </Button>
          <Button color="error" variant="outlined" onClick={() => handleDeny(row.request_id)}>
            Denegar
          </Button>
        </Stack>
      )}
    />
  );
}