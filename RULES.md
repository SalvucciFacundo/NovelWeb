# Reglas de Desarrollo

1. **Angular Moderno**:

   - Usar siempre **Signals** para el manejo de estado en lugar de Observables cuando sea posible.
   - Usar **Control Flow** moderno (`@if`, `@for`, `@switch`) en las plantillas HTML.
   - Evitar `*ngIf`, `*ngFor`, etc.

2. **Estilos**:

   - Mantener el diseño "Premium" (Glassmorphism, Neón).
   - Usar variables CSS definidas en `index.css` o `styles.scss`.

3. **Firebase**:
   - Usar la API modular (v9+).
