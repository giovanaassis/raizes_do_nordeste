import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./src/pages/Home/index";
import Units from "./src/pages/Units";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/units" element={<Units />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRoutes;