import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import LayoutOne from './layout/LayoutOne';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';

function App() {
  const myRoute = createBrowserRouter(createRoutesFromElements(
    <Route>
      <Route path="/" element={<LayoutOne />}>
        <Route index element={<Home />} />
        <Route path="/products" element={<ProductDetails />} />
      </Route>
    </Route>
  ));

  return (
    <>
      <RouterProvider router={myRoute} />
    </>
  );
}

export default App;
