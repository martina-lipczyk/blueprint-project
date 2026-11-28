import App from "./App"
import Kids from "./components/Kids"
import Puzzle from "./components/Puzzle";
import Action from "./components/Action";
import Misc from "./components/Misc";

const routes = [
    {
        path: "/",
        element: <App />,
    },
    {path: "kids", element: <Kids />},
    {path: "puzzle", element: <Puzzle />},
    {path: "action", element: <Action/>}, 
    {path: "misc", element: <Misc/>}
];

export default routes;