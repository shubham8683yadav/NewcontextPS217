import { StrictMode } from "react";
import { createRoot, CreateRoot } from 'react-dom/client'
import './index.css'
import { BrouserRouter } from 'react-route-dom'

createRoot ( document.getElementById("root")).render(

    <BrouserRouter>
    <App/>
    </BrouserRouter>
)