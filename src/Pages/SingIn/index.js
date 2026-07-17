import React from "react";
import { styled, Typography  } from "@mui/material";

const LoginContainer = styled('div')({
    display: 'flex',
    flexDirection: 'row',
    background: 'green',
    height: '100vh'
})

const Imagem = styled('div')({
    flexBasis: "58%",
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
})

const Form = styled('div')({
    flexBasis: "42%",
    display: 'flex',
    flexDirection: 'column',
    margin: '64px 32px',
    alignItems: 'center'
})

function SingIn() {
    return (
        <LoginContainer>
            <Imagem sx={{ background: 'red' }}>
                <Typography style={{ color: '#fff', fontSize: 35, lineHeight: '45px' }}>
                    <strong>
                        Simplificando a forma de conectar desenvolvedores de software!
                    </strong>
                </Typography>
                <Typography
                    variant="body2"
                    style={{
                        color: 'rgb(255,255,255, 0.7)',
                        marginTop: 30,
                        fontSize: 15,
                        lineHeight: '30px',
                    }}
                >
                    Compartilhe seu conhecimento com toda nossa rede de desenvolvedores de
                    software.
                </Typography>
            </Imagem>
            <Form sx={{ background: 'blue' }}>
                <h4>Teste</h4>
            </Form>
        </LoginContainer >
    )
}

export default SingIn