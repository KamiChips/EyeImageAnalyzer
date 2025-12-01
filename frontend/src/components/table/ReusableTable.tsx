import { 
  Box, 
  Divider, 
  Paper, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TablePagination, 
  TableRow, 
  TextField, 
  Typography,
  CircularProgress,
  Stack
} from "@mui/material";
import { useMemo, useState, type JSX } from "react";
import ButtonCustom from "../Button";

export interface Column<T> {
    id: keyof T;
    label: string;
    minWidth?: number;
    align?: "right" | "left" | "center";
    format?: (value:any) => string | JSX.Element;
}

interface TableProps<T> {
    title: string;
    columns: readonly Column<T>[];
    rows: T[];
    searchableField?: keyof T;
    actionColumn?: (row: T) => JSX.Element;
    onAdd?: () => void;
    loading?: boolean; // ← AGREGAR ESTA PROP
}

export default function ReusableTable<T extends Record<string,any>>({
    title, 
    columns, 
    rows, 
    searchableField, 
    actionColumn, 
    onAdd,
    loading = false // ← AGREGAR CON VALOR POR DEFECTO
}: TableProps<T>){
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);
    const [search, setSearch] = useState("");

    const filteredRows = useMemo(() => {
        if(!Array.isArray(rows)) return [];
        if(!searchableField || search.trim() === "") return rows;
        return rows.filter((r) =>
            r[searchableField]?.toString()?.toLowerCase().includes(search.toLowerCase())
        );
    }, [rows, search, searchableField]);

    return(
        <Paper sx={{width: '100%', overflow: "hidden", p:5, boxShadow: 3, borderRadius:'16px'}}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5" fontWeight="bold">
                    {title}
                </Typography>
                {onAdd && (
                    <Box sx={{width:'150px'}}>
                        <ButtonCustom 
                            label={"Add New Record"}
                            onClick={onAdd} 
                        />
                    </Box>
                )}
            </Box>

            <Divider />

            {searchableField && (
                <Box mt={2} mb={2}>
                    <TextField
                        fullWidth
                        label={`Search by ${String(searchableField)}`}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        sx={{ width:'30%' }}
                    />
                </Box>
            )}

            <TableContainer sx={{maxHeight: 500}}>
                <Table stickyHeader>
                    <TableHead>
                        <TableRow>
                            {columns.map((col) => (
                                <TableCell
                                    key={String(col.id)}
                                    style={{minWidth: col.minWidth}}
                                    align={col.align}
                                >
                                    {col.label}
                                </TableCell>
                            ))}
                            {actionColumn && <TableCell align="center">Actions</TableCell>}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            // ← AGREGAR ESTADO DE CARGA
                            <TableRow>
                                <TableCell 
                                    colSpan={columns.length + (actionColumn ? 1 : 0)} 
                                    align="center"
                                    sx={{ py: 5 }}
                                >
                                    <Stack alignItems="center" spacing={2}>
                                        <CircularProgress />
                                        <Typography variant="body2" color="text.secondary">
                                            Loading data...
                                        </Typography>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        ) : filteredRows.length === 0 ? (
                            // ← AGREGAR ESTADO VACÍO
                            <TableRow>
                                <TableCell 
                                    colSpan={columns.length + (actionColumn ? 1 : 0)} 
                                    align="center"
                                    sx={{ py: 5 }}
                                >
                                    <Typography variant="body2" color="text.secondary">
                                        Data not found
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            // ← MOSTRAR DATOS
                            (filteredRows ?? [])
                                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                                .map((row, idx) => (
                                    <TableRow hover key={idx}>
                                        {columns.map((col) => {
                                            const value = row[col.id];
                                            return(
                                                <TableCell key={String(col.id)} align={col.align}>
                                                    {col.format ? col.format(value) : value}
                                                </TableCell>
                                            );
                                        })}
                                        {actionColumn && (
                                            <TableCell align="center">{actionColumn(row)}</TableCell>
                                        )}
                                    </TableRow>
                                ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <TablePagination
                component="div"
                rowsPerPageOptions={[10, 25, 50]}
                count={(filteredRows ?? []).length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={(_, newPage) => setPage(newPage)}
                onRowsPerPageChange={(e) => {
                    setRowsPerPage(+e.target.value);
                    setPage(0);
                }}
            />
        </Paper>
    )
}