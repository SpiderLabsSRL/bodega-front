import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { lazy, Suspense } from "react";

// Páginas con carga diferida
const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Vistas del dashboard con carga diferida
import {
  VenderView,
  ProductosView,
  InventarioView,
  VentasView,
  CotizacionView,
  PagosPendientesView,
  GestionUsuariosView,
  BodegaView,
  ClientesView,
  CajaView,
  RegistraMovimientoView,
  TransferenciasView,
  ViewFallback,
} from "@/components/dashboard/lazyViews";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false, retry: 1 },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<ViewFallback />}>
        <Routes>
          {/* Redirigir a login por defecto */}
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          {/* Ruta de login */}
          <Route path="/login" element={<Login />} />
          
          {/* Rutas protegidas del dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard/bodega" replace />} />
            <Route path="vender" element={<VenderView />} />
            <Route path="productos" element={<ProductosView />} />
            <Route path="inventario" element={<InventarioView />} />
            <Route path="ventas" element={<VentasView />} />
            <Route path="cotizacion" element={<CotizacionView />} />
            <Route path="pagos-pendientes" element={<PagosPendientesView />} />
            <Route path="caja" element={<CajaView />} />
            <Route path="registrar-movimiento" element={<RegistraMovimientoView />} />
            <Route path="transferencias" element={<TransferenciasView />} />
            <Route path="usuarios" element={<GestionUsuariosView />} />
            <Route path="bodega" element={<BodegaView />} />
            <Route path="clientes" element={<ClientesView />} />
          </Route>
          
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;