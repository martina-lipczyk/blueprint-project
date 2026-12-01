import App from "./App"
import Kids from "./components/Kids"
import Puzzle from "./components/Puzzle";
import Action from "./components/Action";
import Misc from "./components/Misc";
import Hints from "./components/Hints";

const routes = [
    {
        path: "/",
        element: <App />,
    },
    {path: "kids", element: <Kids />},
    {path: "puzzle", element: <Puzzle />},
    {path: "action", element: <Action/>}, 
    {path: "misc", element: <Misc/>},
    {path: "misc", element: <Misc/>},
    {path: "hints", element: <Hints/>}
];

export default routes;