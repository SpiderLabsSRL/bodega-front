// Carga diferida (code-splitting) de las vistas del dashboard.
// Cada vista se descarga solo cuando se abre, en lugar de bajar
// toda la aplicación (PDF, escáner, gráficos...) en la primera carga.
import { lazy } from "react";

export const VenderView = lazy(() =>
  import("./VenderView").then((m) => ({ default: m.VenderView }))
);
export const ProductosView = lazy(() =>
  import("./ProductosView").then((m) => ({ default: m.ProductosView }))
);
export const InventarioView = lazy(() =>
  import("./InventarioView").then((m) => ({ default: m.InventarioView }))
);
export const VentasView = lazy(() =>
  import("./VentasView").then((m) => ({ default: m.VentasView }))
);
export const CotizacionView = lazy(() =>
  import("./CotizacionView").then((m) => ({ default: m.CotizacionView }))
);
export const PagosPendientesView = lazy(() =>
  import("./PagosPendientesView").then((m) => ({ default: m.PagosPendientesView }))
);
export const GestionUsuariosView = lazy(() =>
  import("./GestionUsuariosView").then((m) => ({ default: m.GestionUsuariosView }))
);
export const BodegaView = lazy(() =>
  import("./BodegaView").then((m) => ({ default: m.BodegaView }))
);
export const ClientesView = lazy(() =>
  import("./ClientesView").then((m) => ({ default: m.ClientesView }))
);
export const CajaView = lazy(() =>
  import("./CajaView").then((m) => ({ default: m.CajaView }))
);
export const RegistraMovimientoView = lazy(() =>
  import("./RegistraMovimientoView").then((m) => ({ default: m.RegistraMovimientoView }))
);
export const TransferenciasView = lazy(() =>
  import("./TransferenciasView").then((m) => ({ default: m.TransferenciasView }))
);

export const ViewFallback = () => (
  <div className="flex items-center justify-center py-20">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);
