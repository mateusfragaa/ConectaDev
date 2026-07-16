import { createTheme } from "@mui/material/styles";
import { indigo, orange } from "@mui/material/colors";

const theme = createTheme({
    palette: {
        mode: "light",

        primary: {
            light: indigo.A200,
            main: indigo.A400,
            dark: indigo.A700,
        },

        secondary: {
            light: orange.A200,
            main: orange.A400,
            dark: orange.A700,
        },
    }
});

export default theme;