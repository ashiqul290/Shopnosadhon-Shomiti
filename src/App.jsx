import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./page/Home";
import Rootlayout from "./Layout/Rootlayout";

function App() {
  let router = createBrowserRouter([
    {
      path: "/",
      Component: Rootlayout,
      children: [
        { index: true, Component: Home },
        // { path: "about", Component: About },
       
      ],
    },
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
