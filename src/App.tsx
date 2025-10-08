import React, { Suspense, lazy } from "react";
<CurrencyProvider>
<CartProvider>
<Toaster />
<Sonner />


{/* Suspense around routes so lazy pages show a consistent loader */}
<ErrorBoundary>
<Suspense fallback={<Spinner />}>
<Routes>
<Route path="/" element={<Index />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/products" element={<Products />} />
<Route path="/product/:id" element={<ProductDetail />} />


<Route
path="/dashboard"
element={
<ProtectedRoute>
<UserDashboard />
</ProtectedRoute>
}
/>


<Route
path="/admin-dashboard"
element={
<AdminRoute>
<AdminDashboard />
</AdminRoute>
}
/>


<Route path="*" element={<NotFound />} />
</Routes>
</Suspense>
</ErrorBoundary>
</CartProvider>
</CurrencyProvider>
</AuthProvider>
</TooltipProvider>
</QueryClientProvider>
</BrowserRouter>
);


export default App;