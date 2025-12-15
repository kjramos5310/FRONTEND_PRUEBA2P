# Guía de Solución de Problemas (Troubleshooting)

Esta guía te ayudará a resolver los problemas más comunes al ejecutar Purchase Orders Manager.

## 📋 Tabla de Contenidos

1. [Problemas con Docker](#problemas-con-docker)
2. [Problemas con el Frontend](#problemas-con-el-frontend)
3. [Problemas con el Backend](#problemas-con-el-backend)
4. [Problemas con MySQL](#problemas-con-mysql)
5. [Problemas de Conectividad](#problemas-de-conectividad)
6. [Problemas de CORS](#problemas-de-cors)
7. [Problemas de Rendimiento](#problemas-de-rendimiento)

---

## 🐳 Problemas con Docker

### Docker no está corriendo

**Síntoma**: Error "Cannot connect to the Docker daemon"

**Solución**:
```bash
# Windows
# Inicia Docker Desktop desde el menú de inicio

# Linux
sudo systemctl start docker

# Verificar estado
docker info
```

### Puertos en uso

**Síntoma**: Error "port is already allocated" o "address already in use"

**Solución Windows**:
```powershell
# Ver qué proceso usa el puerto 3000
netstat -ano | findstr :3000

# Matar el proceso (reemplaza PID con el número obtenido)
taskkill /PID <PID> /F
```

**Solución Linux/Mac**:
```bash
# Ver qué proceso usa el puerto 3000
lsof -ti:3000

# Matar el proceso
kill -9 $(lsof -ti:3000)
```

**Alternativa**: Cambiar el puerto en `docker-compose.yml`:
```yaml
frontend:
  ports:
    - "3001:80"  # Cambia 3000 por 3001
```

### Contenedores no se inician

**Síntoma**: Contenedores en estado "Exited" o "Restarting"

**Solución**:
```bash
# Ver logs del contenedor problemático
docker-compose logs frontend
docker-compose logs backend
docker-compose logs mysql

# Verificar estado
docker-compose ps

# Reiniciar servicios
docker-compose restart

# Reconstruir desde cero
docker-compose down -v
docker-compose up --build
```

### Sin espacio en disco

**Síntoma**: Error "no space left on device"

**Solución**:
```bash
# Limpiar imágenes no usadas
docker system prune -a

# Limpiar volúmenes no usados
docker volume prune

# Ver uso de espacio
docker system df
```

---

## 🎨 Problemas con el Frontend

### Frontend no carga (página en blanco)

**Síntoma**: Página en blanco o error 404

**Solución**:
```bash
# 1. Verificar que el contenedor esté corriendo
docker-compose ps frontend

# 2. Ver logs
docker-compose logs -f frontend

# 3. Verificar que Nginx esté sirviendo archivos
docker-compose exec frontend ls -la /usr/share/nginx/html

# 4. Reconstruir
docker-compose up --build frontend
```

### Error "Failed to fetch"

**Síntoma**: Frontend muestra error al cargar datos

**Verificaciones**:

1. **Backend está corriendo**:
   ```bash
   curl http://localhost:8080/api/v1/purchase-orders
   ```

2. **Variable de entorno correcta**:
   ```bash
   # Verificar .env en frontend/
   cat frontend/.env
   # Debe ser: VITE_API_BASE_URL=http://localhost:8080/api/v1
   ```

3. **CORS configurado**: Ver sección [Problemas de CORS](#problemas-de-cors)

### Cambios no se reflejan

**Síntoma**: Modificas código pero no ves cambios

**Solución para desarrollo**:
```bash
# Usar modo desarrollo con hot-reload
docker-compose -f docker-compose.dev.yml up --build

# O sin Docker
cd frontend
npm run dev
```

**Solución para producción**:
```bash
# Forzar rebuild sin cache
docker-compose build --no-cache frontend
docker-compose up -d frontend
```

### Errores de TypeScript

**Síntoma**: Errores de compilación de TypeScript

**Solución**:
```bash
cd frontend

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Verificar tipos
npm run build
```

---

## ⚙️ Problemas con el Backend

### Backend no inicia

**Síntoma**: Contenedor backend en estado "Exited"

**Solución**:
```bash
# Ver logs completos
docker-compose logs backend

# Verificar que MySQL esté disponible
docker-compose exec mysql mysqladmin ping -h localhost -u root -prootpassword

# Esperar a que MySQL esté listo
docker-compose up -d mysql
# Esperar 30 segundos
docker-compose up backend
```

### Error de conexión a base de datos

**Síntoma**: "Unable to connect to database" o "Connection refused"

**Solución**:
```bash
# 1. Verificar que MySQL esté corriendo
docker-compose ps mysql

# 2. Verificar credenciales en docker-compose.yml
# Backend debe usar: mysql:3306 (no localhost)
# URL: jdbc:mysql://mysql:3306/purchase_orders_db

# 3. Probar conexión manualmente
docker-compose exec backend ping mysql

# 4. Reiniciar con dependencias
docker-compose down
docker-compose up -d mysql
# Esperar health check
docker-compose up backend
```

### Error 404 en endpoints

**Síntoma**: API retorna 404 para /api/v1/purchase-orders

**Verificación**:
```bash
# Verificar que el endpoint existe
docker-compose exec backend curl http://localhost:8080/api/v1/purchase-orders

# Ver logs del backend
docker-compose logs -f backend

# Verificar estructura de controladores en tu código
```

---

## 🗄️ Problemas con MySQL

### MySQL no inicia

**Síntoma**: Contenedor mysql en estado "Restarting"

**Solución**:
```bash
# Ver logs
docker-compose logs mysql

# Si hay problema con datos corruptos
docker-compose down -v
docker volume rm gui_examen_mysql_data
docker-compose up -d mysql
```

### No puedo conectarme desde host

**Síntoma**: No puedo conectar a MySQL desde DBeaver/MySQL Workbench

**Solución**:
```bash
# Configuración correcta:
# Host: localhost
# Port: 3307 (no 3306)
# User: appuser
# Password: apppassword
# Database: purchase_orders_db

# Verificar que el puerto esté expuesto
docker-compose ps mysql
# Debe mostrar: 0.0.0.0:3307->3306/tcp
```

### Tabla no existe

**Síntoma**: "Table 'purchase_orders' doesn't exist"

**Solución**:
```bash
# 1. Verificar configuración de Hibernate
# En docker-compose.yml debe estar:
# SPRING_JPA_HIBERNATE_DDL_AUTO=update

# 2. Crear tabla manualmente
docker-compose exec mysql mysql -uappuser -papppassword purchase_orders_db

# Ejecutar SQL:
CREATE TABLE purchase_orders (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    order_number VARCHAR(255) NOT NULL UNIQUE,
    supplier_name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL,
    total_amount DECIMAL(19,2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expected_delivery_date DATE
);
```

### Problemas de permisos

**Síntoma**: "Access denied for user"

**Solución**:
```bash
# Conectar como root y verificar usuarios
docker-compose exec mysql mysql -uroot -prootpassword

# SQL:
SELECT User, Host FROM mysql.user;
SHOW GRANTS FOR 'appuser'@'%';

# Si el usuario no existe
CREATE USER 'appuser'@'%' IDENTIFIED BY 'apppassword';
GRANT ALL PRIVILEGES ON purchase_orders_db.* TO 'appuser'@'%';
FLUSH PRIVILEGES;
```

---

## 🌐 Problemas de Conectividad

### Frontend no puede conectarse al Backend

**Síntoma**: Error "Network Error" o "ERR_CONNECTION_REFUSED"

**Checklist**:

1. **Backend corriendo**:
   ```bash
   curl http://localhost:8080/api/v1/purchase-orders
   ```

2. **URL correcta en frontend**:
   ```bash
   # frontend/.env debe tener:
   VITE_API_BASE_URL=http://localhost:8080/api/v1
   ```

3. **CORS configurado**: Ver siguiente sección

4. **Red Docker**:
   ```bash
   docker network inspect gui_examen_purchase-orders-network
   # Debe mostrar los 3 contenedores
   ```

### No puedo acceder desde otra computadora

**Síntoma**: Funciona en localhost pero no desde otra PC

**Solución**:
```yaml
# En docker-compose.yml, cambiar:
frontend:
  ports:
    - "0.0.0.0:3000:80"  # Exponer en todas las interfaces

backend:
  ports:
    - "0.0.0.0:8080:8080"
```

```bash
# Windows: Permitir en firewall
# Panel de Control → Firewall → Permitir aplicación
# Agregar puertos 3000 y 8080
```

---

## 🚫 Problemas de CORS

### Error "CORS policy: No 'Access-Control-Allow-Origin'"

**Síntoma**: Frontend recibe error CORS

**Solución Backend (Spring Boot)**:

Crear/verificar clase de configuración CORS:

```java
package com.example.purchaseorders.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class CorsConfig implements WebMvcConfigurer {
    
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                    "http://localhost:3000",
                    "http://127.0.0.1:3000"
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
```

**Verificar**:
```bash
# Hacer petición OPTIONS (preflight)
curl -X OPTIONS http://localhost:8080/api/v1/purchase-orders \
  -H "Origin: http://localhost:3000" \
  -H "Access-Control-Request-Method: GET" \
  -v
```

---

## 🐌 Problemas de Rendimiento

### Frontend lento al cargar

**Solución**:

1. **Usar build de producción**:
   ```bash
   docker-compose up --build
   # No usar docker-compose.dev.yml en producción
   ```

2. **Verificar compresión Gzip**:
   ```bash
   curl -H "Accept-Encoding: gzip" -I http://localhost:3000
   # Debe incluir: Content-Encoding: gzip
   ```

3. **Optimizar queries**:
   - Usar filtros para reducir resultados
   - Implementar paginación
   - Considerar cache en frontend

### Backend lento

**Solución**:

1. **Verificar logs lentos**:
   ```bash
   # En docker-compose.yml, activar:
   SPRING_JPA_SHOW_SQL=true
   ```

2. **Añadir índices en MySQL**:
   ```sql
   CREATE INDEX idx_status ON purchase_orders(status);
   CREATE INDEX idx_currency ON purchase_orders(currency);
   CREATE INDEX idx_created_at ON purchase_orders(created_at);
   ```

3. **Aumentar recursos Docker**:
   - Docker Desktop → Settings → Resources
   - Aumentar CPU y RAM

---

## 🔧 Comandos Útiles de Diagnóstico

### Ver todo el estado

```bash
# Ver todos los contenedores
docker-compose ps

# Ver uso de recursos
docker stats

# Ver logs de todo
docker-compose logs -f

# Ver red
docker network ls
docker network inspect gui_examen_purchase-orders-network

# Ver volúmenes
docker volume ls
docker volume inspect gui_examen_mysql_data
```

### Reinicio completo

```bash
# Parar todo
docker-compose down

# Eliminar volúmenes (¡CUIDADO: elimina datos!)
docker-compose down -v

# Limpiar imágenes antiguas
docker system prune -a

# Reconstruir todo
docker-compose build --no-cache
docker-compose up -d

# Ver logs
docker-compose logs -f
```

### Acceder a contenedores

```bash
# Shell en frontend
docker-compose exec frontend sh

# Shell en backend
docker-compose exec backend sh

# MySQL CLI
docker-compose exec mysql mysql -uappuser -papppassword purchase_orders_db

# Ver procesos en contenedor
docker-compose exec frontend ps aux
```

---

## 📞 Obtener Ayuda

Si ninguna solución funciona:

1. **Ver todos los logs**:
   ```bash
   docker-compose logs > logs.txt
   ```

2. **Verificar versiones**:
   ```bash
   docker --version
   docker-compose --version
   node --version
   ```

3. **Información del sistema**:
   ```bash
   # Windows
   systeminfo

   # Linux/Mac
   uname -a
   ```

4. **Crear issue** con:
   - Descripción del problema
   - Logs relevantes
   - Pasos para reproducir
   - Versiones de software

---

## ✅ Checklist de Diagnóstico

Antes de reportar un problema, verifica:

- [ ] Docker Desktop está corriendo
- [ ] Puertos 3000, 8080, 3307 están disponibles
- [ ] No hay errores en logs: `docker-compose logs`
- [ ] Contenedores están corriendo: `docker-compose ps`
- [ ] Health checks pasan (esperar 1-2 minutos)
- [ ] Variables de entorno configuradas correctamente
- [ ] Backend responde: `curl http://localhost:8080/api/v1/purchase-orders`
- [ ] MySQL acepta conexiones
- [ ] CORS configurado en backend
- [ ] Suficiente espacio en disco: `docker system df`

---

**Última actualización**: Diciembre 15, 2025
