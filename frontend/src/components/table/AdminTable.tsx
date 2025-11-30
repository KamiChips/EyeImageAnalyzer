import { useEffect, useState } from "react";
import { Button, Stack } from "@mui/material";
import ReusableTable from "./ReusableTable";
import { approveRequest, denyRequest, getPendingUsers } from "../../services/admin/pendinUsers";

interface PendingUser {
  user_id: string;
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
    { id: "name", label: "Name", minWidth: 120 },
    { id: "lastname", label: "Last Name", minWidth: 120 },
    { id: "email", label: "Email", minWidth: 150 },
    { id: "role_name", label: "Requested role", minWidth: 150 },
  ] as const;

  return (
    <ReusableTable
      title="Pending Users"
      columns={columns}
      rows={rows ?? []}
      searchableField="name"
      actionColumn={(row) => (
        <Stack direction="row" spacing={1}>
          <Button color="success" variant="contained" onClick={() => handleApprove(row.user_id)}>
            Approve
          </Button>
          <Button color="error" variant="outlined" onClick={() => handleDeny(row.user_id)}>
            Deny
          </Button>
        </Stack>
      )}
    />
  );
}