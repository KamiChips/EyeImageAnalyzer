import { Box, Tab, Tabs } from "@mui/material";
import { useState } from "react";

interface AuthTabProps {
    tabs: Array<{
        label: string;
        component: React.ReactNode;
    }>;
}

export default function AuthTabs({tabs}: AuthTabProps ){
    const [value, setValue] = useState(0);

    const handleChange = (_: React.SyntheticEvent, newValue: number) => {
        setValue(newValue);
    };

    return(
        <Box sx={{width:"100%"}}>
            <Tabs
            value={value}
            onChange={handleChange}
            centered
            sx={{mb: 2}}>
                {tabs.map((t, index) => (
                    <Tab key={index} label={t.label}/>
                ))}
            </Tabs>

            <Box sx={{mt:1}}>
                {tabs[value].component}
            </Box>
        </Box>
    )
}