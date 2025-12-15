# Arquitectura del Sistema - Purchase Orders Manager

## Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                         USUARIO FINAL                            │
│                      (Navegador Web)                             │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ HTTP (Port 3000)
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                    FRONTEND (React)                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Container: purchase-orders-frontend                     │   │
│  │  Image: nginx:alpine                                     │   │
│  │  Port: 3000:80                                           │   │
│  │                                                          │   │
│  │  - React 18 + TypeScript                                │   │
│  │  - Vite Build Tool                                      │   │
│  │  - TailwindCSS                                          │   │
│  │  - React Query (state management)                       │   │
│  │  - Axios (HTTP client)                                  │   │
│  │  - React Hook Form                                      │   │
│  │  - Nginx (web server)                                   │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ REST API (Port 8080)
                         │ GET/POST /api/v1/purchase-orders
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                   BACKEND (Spring Boot)                          │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Container: purchase-orders-backend                      │   │
│  │  Image: Custom Java/Spring Boot                         │   │
│  │  Port: 8080:8080                                        │   │
│  │                                                          │   │
│  │  - Spring Boot 3.x                                      │   │
│  │  - Spring Data JPA                                      │   │
│  │  - Spring Web (REST API)                                │   │
│  │  - MySQL Connector                                      │   │
│  │  - Bean Validation                                      │   │
│  │  - CORS Configuration                                   │   │
│  │  - Actuator (health checks)                             │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────────┘
                         │
                         │ JDBC (Port 3306 interno)
                         │ jdbc:mysql://mysql:3306/purchase_orders_db
                         │
┌────────────────────────▼────────────────────────────────────────┐
│                    DATABASE (MySQL)                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │  Container: purchase-orders-mysql                        │   │
│  │  Image: mysql:8.0                                        │   │
│  │  Port: 3307:3306 (host:container)                       │   │
│  │                                                          │   │
│  │  Database: purchase_orders_db                           │   │
│  │  User: appuser                                          │   │
│  │  Volume: mysql_data (persistencia)                      │   │
│  │                                                          │   │
│  │  Tables:                                                │   │
│  │    - purchase_orders                                    │   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    DOCKER NETWORK                                │
│                  purchase-orders-network                         │
│                       (Bridge)                                   │
└─────────────────────────────────────────────────────────────────┘
```

## Flujo de Datos

### 1. Listar Órdenes de Compra

```
Usuario → Frontend → GET /api/v1/purchase-orders?filters
                     ↓
                   Backend → SELECT * FROM purchase_orders WHERE ...
                     ↓
                   MySQL → Retorna filas
                     ↓
                   Backend → JSON Response
                     ↓
                   Frontend → Renderiza tabla/cards
                     ↓
                   Usuario ve las órdenes
```

### 2. Crear Nueva Orden

```
Usuario → Formulario → Validación Client-Side
                       ↓
                     POST /api/v1/purchase-orders + JSON body
                       ↓
                     Backend → Validación Server-Side
                       ↓
                     Backend → INSERT INTO purchase_orders
                       ↓
                     MySQL → Persiste datos
                       ↓
                     Backend → Retorna orden creada (JSON)
                       ↓
                     Frontend → Toast notification + Refetch
                       ↓
                     Usuario ve confirmación
```

## Modelo de Datos

### Entidad: PurchaseOrder

```sql
CREATE TABLE purchase_orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(255) NOT NULL UNIQUE,
    supplier_name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    total_amount DECIMAL(19,2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expected_delivery_date DATE,
    
    CHECK (status IN ('DRAFT', 'SUBMITTED', 'APPROVED', 'REJECTED', 'CANCELLED')),
    CHECK (currency IN ('USD', 'EUR')),
    CHECK (total_amount >= 0)
);

CREATE INDEX idx_status ON purchase_orders(status);
CREATE INDEX idx_currency ON purchase_orders(currency);
CREATE INDEX idx_created_at ON purchase_orders(created_at);
```

## Tecnologías por Capa

### Frontend
- **Framework**: React 18.2
- **Lenguaje**: TypeScript 5.2
- **Build Tool**: Vite 5.0
- **Estilos**: TailwindCSS 3.3
- **HTTP Client**: Axios 1.6
- **State Management**: React Query 5.12
- **Forms**: React Hook Form 7.49
- **Notifications**: React Toastify 9.1
- **Icons**: Lucide React
- **Server**: Nginx (Alpine)

### Backend
- **Framework**: Spring Boot 3.x
- **Lenguaje**: Java 17+
- **ORM**: Spring Data JPA / Hibernate
- **Database Driver**: MySQL Connector
- **Validation**: Bean Validation (JSR 380)
- **Build Tool**: Maven / Gradle

### Database
- **DBMS**: MySQL 8.0
- **Storage Engine**: InnoDB
- **Character Set**: utf8mb4
- **Collation**: utf8mb4_unicode_ci

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Network**: Bridge Network
- **Volumes**: Named volumes (mysql_data)

## Puertos

| Servicio  | Puerto Host | Puerto Container | Propósito                |
|-----------|-------------|------------------|--------------------------|
| Frontend  | 3000        | 80               | HTTP Web Server          |
| Backend   | 8080        | 8080             | REST API                 |
| MySQL     | 3307        | 3306             | Database Server          |

## Variables de Entorno

### Frontend
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

### Backend
```env
SPRING_DATASOURCE_URL=jdbc:mysql://mysql:3306/purchase_orders_db
SPRING_DATASOURCE_USERNAME=appuser
SPRING_DATASOURCE_PASSWORD=apppassword
SPRING_JPA_HIBERNATE_DDL_AUTO=update
SPRING_JPA_SHOW_SQL=true
SERVER_PORT=8080
```

### MySQL
```env
MYSQL_ROOT_PASSWORD=rootpassword
MYSQL_DATABASE=purchase_orders_db
MYSQL_USER=appuser
MYSQL_PASSWORD=apppassword
```

## Health Checks

Cada servicio tiene configurado un health check:

### Frontend
```bash
wget --no-verbose --tries=1 --spider http://localhost:80/health
```

### Backend
```bash
curl -f http://localhost:8080/actuator/health
```

### MySQL
```bash
mysqladmin ping -h localhost -u root -prootpassword
```

## Dependencias entre Servicios

```
Frontend → depends_on → Backend
Backend  → depends_on → MySQL (healthy)
```

## Volúmenes Persistentes

- **mysql_data**: Almacena los datos de MySQL de forma persistente
  - Ubicación: Gestionado por Docker
  - Propósito: Mantener datos entre reinicios

## Seguridad

### Frontend
- Headers de seguridad (X-Frame-Options, X-Content-Type-Options)
- Sin credenciales embebidas
- CORS configurado en backend

### Backend
- CORS habilitado para localhost:3000
- Validación de entrada (Bean Validation)
- Passwords en variables de entorno
- Actuator endpoints limitados

### Database
- Usuario no-root para la aplicación
- Red interna (no expuesto directamente)
- Puerto custom (3307) para evitar conflictos

## Optimizaciones

### Frontend
- Build multi-stage (reducción de tamaño)
- Nginx con compresión Gzip
- Cache de assets estáticos
- Minificación de código

### Backend
- Build multi-stage si aplica
- Connection pooling
- Hibernate cache
- Query optimization

### Database
- Índices en columnas frecuentes
- InnoDB buffer pool
- Query cache

## Escalabilidad Futura

Para escalar el sistema:

1. **Frontend**: Usar CDN para assets estáticos
2. **Backend**: Múltiples instancias con load balancer
3. **Database**: Read replicas, partitioning
4. **Cache**: Redis para sesiones/queries
5. **Monitoring**: Prometheus + Grafana
6. **Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
