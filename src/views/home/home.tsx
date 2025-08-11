import type {FC} from "react";
import {appShallowEqual, useAppDispatch, useAppSelector} from "@/store";
import {asyncUpdateNameAction, updateNameAction} from "@/store/modules/app";
import {NavLink} from "react-router";
import Button from "@mui/material/Button";
import {Box, Card, createTheme, Grid, styled, Typography, useTheme} from "@mui/material";
import {usingMuiCSSVar, usingMuiCSSVar_Palette} from "@/themes/config-hooks/utils";

interface IProps {}

const TestStyle = styled("div")(({theme}) => ({
    color: theme.palette.secondary.main,
}));

const HomeView: FC<IProps> = () => {
    // -- 获取 App Store 中的 name 状态
    const {name} = useAppSelector(
        (state) => ({
            name: state.app.name,
        }),
        appShallowEqual
    );

    const dispatch = useAppDispatch();

    const theme = useTheme();

    theme.breakpoints.up("mobile");

    useEffect(() => {
        console.log("Theme:", theme, theme.customShadows?.z12primary, theme.vars?.spacing);
    }, []);

    return (
        <div>
            <h1>HomeView: {name}</h1>
            <hr />
            {/* dispatch 修改 App Store 中的 name 状态 */}
            <button onClick={() => (name === "H" ? dispatch(updateNameAction("SH")) : dispatch(updateNameAction("H")))}>Toggle Name</button>
            {/* 异步 action 修改 App Store 中的 name 状态*/}
            <button onClick={() => dispatch(asyncUpdateNameAction())}>Async Update Name</button>
            {/* 跳转 about 页面 */}
            <NavLink to="/about">
                <button>To About Page</button>
            </NavLink>
            {/* Button */}
            <Button variant="contained">Hello world</Button>
            <Box sx={{color: "primary.main"}}>
                <Typography variant="customVariant">Test</Typography>
            </Box>
            <div style={{color: usingMuiCSSVar_Palette("primary-main")}}>TEST CSS 变量</div>
            <div style={{color: "primary.main", boxShadow: theme.customShadows?.z12}}>TEST</div>
            <TestStyle>Test Styled</TestStyle>
            <hr />
            <Card variant="outlined">Card</Card>
            <Button variant="newVariant" color="primary">
                New Variant
            </Button>
        </div>
    );
};

export default HomeView;
