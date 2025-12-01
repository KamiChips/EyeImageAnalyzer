import { MainLayout } from "../layouts/MainLayout";
import RecordsTable from "../components/table/RecordsTable";


export default function RecordsPage(){
    return(
        <MainLayout title="Records">
            <RecordsTable />
        </MainLayout>
    );
}