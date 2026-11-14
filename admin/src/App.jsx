import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import ProductForm from './pages/ProductForm';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';
import Categories from './pages/Categories';
import Collections from './pages/Collections';
import CollectionForm from './pages/CollectionForm';
import Orders from './pages/Orders';
import OrderDetail from './pages/OrderDetail';
import Blog from './pages/Blog';
import BlogForm from './pages/BlogForm';
import Users from './pages/Users';
import BlogComments from './pages/BlogComments';

import { ToastProvider } from './context/ToastContext';




function App() {
  return (
    <ToastProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AdminLayout>
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/products/new" element={<ProductForm />} />
                  <Route path="/products/:id/edit" element={<ProductForm />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/collections" element={<Collections />} />
                  <Route path="/collections/new" element={<CollectionForm />} />
                  <Route path="/collections/:id/edit" element={<CollectionForm />} />
                  <Route path="/orders" element={<Orders />} />
                  <Route path="/orders/:id" element={<OrderDetail />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/comments" element={<BlogComments />} />
                  <Route path="/blog/new" element={<BlogForm />} />
                  <Route path="/blog/:slug/edit" element={<BlogForm />} />
                  <Route path="/users" element={<Users />} />

                </Routes>
              </AdminLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </ToastProvider>
  );
}

export default App;