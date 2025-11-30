import AdminTable from "../../components/table/AdminTable";
import { MainLayout } from "../../layouts/MainLayout";


export default function AdminPage(){
    return(
        <MainLayout>
            <AdminTable />
        </MainLayout>
    );
}