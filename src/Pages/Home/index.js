import React from "react";
// Biblioteca para fazer styles como objetos 
import { styled, Container, Box } from "@mui/material";

import Header from "./Components/Header";
import Navbar from "./Components/NavBar";
import Feed from "./Components/Feed";

const DivContainer = styled("div")({
    margin: 0,
    padding: 0,
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
})

const Main = styled("main")({
    height: "100vh",
    padding: 24
})


function Home() {
    return (
        <DivContainer sx={{ backgroundColor: '#d9dcdf'}}>
            <Header />
            <div style={{ minHeight: 64 }}></div>
            <Main>
                <Container maxWidth="lg">
                    <Box sx={{display: 'flex'}}>
                        <Navbar />
                        <Feed />
                    </Box>
                </Container>
            </Main>
        </DivContainer>
    )
}

export default Home