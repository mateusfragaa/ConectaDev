import React from "react";

import { styled, Paper, Button, ListSubheader, ListItem, ListItemText
 } from "@mui/material"

// default é 8 com esse parâmetro 2 faz 8 * 2 = 16
const PaperStyled = styled(Paper)(({theme}) => ({
    padding : theme.spacing(2),
    width: 275,
    marginRight : theme.spacing(3),
    height:'365px'
}))

const tags = [
    {"id":1, "name":"PHP"},
    {"id":2, "name":"React Js"},
    {"id":3, "name":"Laravel"},
    {"id":4, "name":"Node"},
    {"id":5, "name":"Java"},
    {"id":6, "name":"Apis"},
]

function Navbar() {
    return (
        <PaperStyled>
            <Button variant="outlined" color="secondary" sx={{width: '100%'}}>Registrar Grade</Button>
            <ListSubheader>Tags em Alta</ListSubheader>
            {
                tags.map(item => (
                    <ListItem dense button key={`item-${item.id}-${item.name}`}>
                        <ListItemText primary={`#${item.name}`}/>
                    </ListItem>
                ))
            }
            <ListItem button>
                Exibir mais Tags
            </ListItem>
        </PaperStyled>
    )
}

export default Navbar