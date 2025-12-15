# UI/UX Documentation

Documentación visual de la interfaz de usuario del Purchase Orders Manager.

## 🎨 Paleta de Colores

```
Primary Colors:
- Blue 600: #2563eb (botones principales, enlaces)
- Blue 700: #1d4ed8 (hover states)
- Blue 100: #dbeafe (fondos sutiles)

Status Colors:
- Gray (DRAFT): #6b7280
- Blue (SUBMITTED): #3b82f6
- Green (APPROVED): #10b981
- Red (REJECTED): #ef4444
- Orange (CANCELLED): #f97316

Neutrals:
- Gray 900: #111827 (texto principal)
- Gray 600: #4b5563 (texto secundario)
- Gray 100: #f3f4f6 (fondos)
- White: #ffffff (superficies)
```

## 📱 Layout Principal

```
┌──────────────────────────────────────────────────────────────────────┐
│                           HEADER BAR                                  │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  📦 Órdenes de Compra                    [🔄] [+ Nueva Orden]  │ │
│  │  Gestiona y consulta todas tus órdenes                          │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                        PANEL DE FILTROS                               │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  🔍 Filtros Avanzados (3)                    [✕ Limpiar]       │ │
│  │  ┌──────────────┬──────────────┬──────────────┬──────────────┐ │ │
│  │  │ 🔎 Búsqueda  │   📋 Estado  │   💰 Moneda  │  Min/Max $  │ │ │
│  │  │ [_________]  │   [APPROVED] │   [USD    ]  │  [____][__] │ │ │
│  │  └──────────────┴──────────────┴──────────────┴──────────────┘ │ │
│  │  ┌──────────────┬──────────────┐                                │ │
│  │  │ 📅 Desde     │  📅 Hasta    │                                │ │
│  │  │ [2025-01-01] │  [2025-12-31]│                                │ │
│  │  └──────────────┴──────────────┘                                │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                        LISTA DE ÓRDENES                               │
│  5 órdenes encontradas                                                │
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐  │
│  │ 📦 PO-2025-001   │  │ 📦 PO-2025-002   │  │ 📦 PO-2025-003   │  │
│  │ ID: 1            │  │ ID: 2            │  │ ID: 3            │  │
│  │ [  BORRADOR  ]   │  │ [  ENVIADA   ]   │  │ [  APROBADA  ]   │  │
│  │                  │  │                  │  │                  │  │
│  │ 🏢 Tech Supplies │  │ 🏢 Global Parts  │  │ 🏢 Office Sol.   │  │
│  │ 💵 $2,500.00 USD │  │ 💶 €3,750.50 EUR │  │ 💵 $1,200.75 USD │  │
│  │ 🕐 Dec 15, 10:30 │  │ 🕐 Dec 15, 11:45 │  │ 🕐 Dec 15, 14:20 │  │
│  │ 📅 Entrega:      │  │ 📅 Entrega:      │  │ 📅 Entrega:      │  │
│  │    Dec 31, 2025  │  │    Jan 15, 2026  │  │    Dec 20, 2025  │  │
│  └──────────────────┘  └──────────────────┘  └──────────────────┘  │
│                                                                       │
│  ┌──────────────────┐  ┌──────────────────┐                         │
│  │ 📦 PO-2025-004   │  │ 📦 PO-2025-005   │                         │
│  │ ID: 4            │  │ ID: 5            │                         │
│  │ [ RECHAZADA  ]   │  │ [ CANCELADA  ]   │                         │
│  │                  │  │                  │                         │
│  │ 🏢 Budget Sup.   │  │ 🏢 Euro Import   │                         │
│  │ 💵 $500.00 USD   │  │ 💶 €8,900.00 EUR │                         │
│  │ 🕐 Dec 15, 09:15 │  │ 🕐 Dec 15, 16:30 │                         │
│  │                  │  │ 📅 Entrega:      │                         │
│  │                  │  │    Feb 1, 2026   │                         │
│  └──────────────────┘  └──────────────────┘                         │
└──────────────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────────┐
│                           FOOTER                                      │
│                Purchase Orders Manager © 2025                         │
└──────────────────────────────────────────────────────────────────────┘
```

## 📝 Formulario de Creación

```
┌───────────────────────────────────────────────────────────────────────┐
│  ✕                    Nueva Orden de Compra                           │
├───────────────────────────────────────────────────────────────────────┤
│                                                                        │
│  ┌─────────────────────────────┬─────────────────────────────────┐   │
│  │ Número de Orden *           │ Nombre del Proveedor *          │   │
│  │ [PO-____________]            │ [Proveedor XYZ_______________] │   │
│  │                              │                                 │   │
│  └─────────────────────────────┴─────────────────────────────────┘   │
│                                                                        │
│  ┌─────────────────────────────┬─────────────────────────────────┐   │
│  │ Estado *                     │ Moneda *                        │   │
│  │ [DRAFT          ▼]           │ [USD            ▼]              │   │
│  │                              │                                 │   │
│  └─────────────────────────────┴─────────────────────────────────┘   │
│                                                                        │
│  ┌─────────────────────────────┬─────────────────────────────────┐   │
│  │ Monto Total *                │ Fecha de Entrega Esperada       │   │
│  │ [1500.50_______________]     │ [2025-12-31               ]     │   │
│  │                              │                                 │   │
│  └─────────────────────────────┴─────────────────────────────────┘   │
│                                                                        │
│  Los campos marcados con * son obligatorios                           │
│                                                                        │
├───────────────────────────────────────────────────────────────────────┤
│                                          [Cancelar] [💾 Guardar]      │
└───────────────────────────────────────────────────────────────────────┘
```

## 🎯 Estados Visuales

### Indicadores de Estado

```
┌──────────────────────────────────────────────┐
│  Estados de Órdenes con sus colores:         │
│                                               │
│  [ BORRADOR   ]  ← Gris                      │
│  [ ENVIADA    ]  ← Azul                      │
│  [ APROBADA   ]  ← Verde                     │
│  [ RECHAZADA  ]  ← Rojo                      │
│  [ CANCELADA  ]  ← Naranja                   │
└──────────────────────────────────────────────┘
```

### Loading State

```
┌──────────────────────────────────────────────┐
│                                               │
│              ⟳ Cargando...                    │
│                                               │
│         Por favor espera un momento           │
│                                               │
└──────────────────────────────────────────────┘
```

### Error State

```
┌──────────────────────────────────────────────┐
│              ⚠️ Error                         │
│                                               │
│  Error al cargar las órdenes de compra.      │
│  Por favor, verifica que el backend esté     │
│  en ejecución.                                │
│                                               │
│          [🔄 Reintentar]                      │
└──────────────────────────────────────────────┘
```

### Empty State

```
┌──────────────────────────────────────────────┐
│                                               │
│              📦                               │
│                                               │
│      No hay órdenes de compra                 │
│      Crea una nueva orden para comenzar       │
│                                               │
└──────────────────────────────────────────────┘
```

### Success Toast

```
┌──────────────────────────────────────────────┐
│  ✅ Orden de compra creada exitosamente      │
└──────────────────────────────────────────────┘
```

### Error Toast

```
┌──────────────────────────────────────────────┐
│  ❌ Error al crear la orden de compra        │
└──────────────────────────────────────────────┘
```

## 📱 Responsive Design

### Desktop (≥1024px)

```
┌─────────────────────────────────────────────────────────────┐
│                         HEADER                               │
├─────────────────────────────────────────────────────────────┤
│                       FILTROS (1 fila)                       │
├─────────────────────────────────────────────────────────────┤
│  ┌────────┐  ┌────────┐  ┌────────┐  (3 columnas)          │
│  │ Orden 1│  │ Orden 2│  │ Orden 3│                         │
│  └────────┘  └────────┘  └────────┘                         │
│  ┌────────┐  ┌────────┐  ┌────────┐                         │
│  │ Orden 4│  │ Orden 5│  │ Orden 6│                         │
│  └────────┘  └────────┘  └────────┘                         │
└─────────────────────────────────────────────────────────────┘
```

### Tablet (768px - 1023px)

```
┌─────────────────────────────────────────────┐
│                 HEADER                       │
├─────────────────────────────────────────────┤
│            FILTROS (2 filas)                 │
├─────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  (2 columnas)  │
│  │  Orden 1 │  │  Orden 2 │                 │
│  └──────────┘  └──────────┘                 │
│  ┌──────────┐  ┌──────────┐                 │
│  │  Orden 3 │  │  Orden 4 │                 │
│  └──────────┘  └──────────┘                 │
└─────────────────────────────────────────────┘
```

### Mobile (< 768px)

```
┌─────────────────────┐
│      HEADER         │
│  [☰] [+ Nuevo]      │
├─────────────────────┤
│   FILTROS           │
│   (acordeón)        │
├─────────────────────┤
│  ┌───────────────┐  │
│  │   Orden 1     │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │   Orden 2     │  │
│  └───────────────┘  │
│  ┌───────────────┐  │
│  │   Orden 3     │  │
│  └───────────────┘  │
└─────────────────────┘
```

## 🎬 Interacciones

### Hover Effects

```
Card Normal:         Card Hover:
┌─────────────┐     ┌─────────────┐
│  PO-001     │     │  PO-001     │  ← Sombra más intensa
│  ...        │ →   │  ...        │  ← Cursor: pointer
└─────────────┘     └─────────────┘
```

### Click Feedback

```
Button Normal:      Button Active:
┌───────────┐      ┌───────────┐
│  Guardar  │  →   │  Guardando│  ← Spinner + texto
└───────────┘      └───────────┘
```

### Form Validation

```
Campo válido:
┌────────────────────────┐
│ PO-001                 │ ✓
└────────────────────────┘

Campo inválido:
┌────────────────────────┐
│ po-001                 │ ✗
└────────────────────────┘
⚠️ Solo mayúsculas, números y guiones
```

## 🎨 Componentes Reutilizables

### Button

```
Primary:     Secondary:    Danger:
┌─────────┐  ┌─────────┐  ┌─────────┐
│ Guardar │  │ Cancelar│  │ Eliminar│
└─────────┘  └─────────┘  └─────────┘
  Azul          Gris         Rojo
```

### Badge

```
Status Badges:
[ BORRADOR ] [ ENVIADA ] [ APROBADA ] [ RECHAZADA ] [ CANCELADA ]
   Gris        Azul        Verde         Rojo         Naranja
```

### Icon + Text

```
🏢 Nombre del Proveedor
💵 $1,500.00 USD
📅 31 de diciembre de 2025
🕐 Creada: 15 dic, 10:30
```

## 🔤 Tipografía

```
Heading 1 (h1): 3xl, font-bold, gray-900
  → "Órdenes de Compra"

Heading 2 (h2): 2xl, font-bold, gray-900
  → "Nueva Orden de Compra"

Heading 3 (h3): lg, font-semibold, gray-900
  → "5 órdenes encontradas"

Body: base, font-normal, gray-700
  → Texto general

Small: sm, font-normal, gray-500
  → Texto secundario, timestamps

Extra Small: xs, font-normal, gray-400
  → Ayuda, hints
```

## 📐 Espaciado

```
Spacing Scale (Tailwind):
- p-2  = 0.5rem (8px)   → Padding pequeño
- p-4  = 1rem (16px)    → Padding estándar
- p-6  = 1.5rem (24px)  → Padding medio
- p-8  = 2rem (32px)    → Padding grande

Gap/Margin:
- gap-3 = 0.75rem (12px) → Entre elementos pequeños
- gap-4 = 1rem (16px)    → Entre elementos estándar
- gap-6 = 1.5rem (24px)  → Entre secciones
```

## 🎯 Accesibilidad

```
Contraste de colores: WCAG AA compliant
Tamaños de botón: Mínimo 44x44px (táctil)
Focus states: Outline visible en navegación por teclado
Labels: Todos los inputs tienen labels
Alt text: Iconos decorativos con aria-hidden="true"
Semantic HTML: header, main, footer, nav
```

---

**Diseño basado en**: Material Design + Tailwind UI
**Iconos**: Lucide React
**Fuente**: System fonts (Inter, sans-serif)
