import React from "react";
import { AppBar, Box, Button, SvgIcon, Toolbar, Avatar } from "@mui/material";
import { Bell } from "react-feather";

export default function Headers() {
    return (
        <AppBar color="inherit" position="fixed">
            <Toolbar>
                <Box component="img" src="logo192.png" sx={{width:"50px"}} />
                <div style={{flexGrow: 1}}>{/*Para dar espaçamento */}</div>
                <Box component="div" sx={{
                    display:'flex',
                    alignItems:'center'
                }}>
                    <Button variant="contained" color="primary" sx={{marginRight:'10px'}}>
                        Novo Post
                    </Button>
                    <SvgIcon style={{marginRight: '10px'}}>
                        <Bell />
                    </SvgIcon>
                    <Avatar alt="Mateus Fragaa" sx={{ marginRight: '10px' }}>M</Avatar>
                </Box>
            </Toolbar>
        </AppBar>
    )
}

// userSection
// display:'flex',
// alignItens: 'center'

// button:
// marginRight: 10