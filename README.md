# 🎓 GlobalScholar

> Aplicación híbrida para encontrar becas internacionales mediante un sistema de matching inteligente.

[![Angular](https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular)](https://angular.io/)
[![Ionic](https://img.shields.io/badge/Ionic-8-3880FF?style=flat-square&logo=ionic)](https://ionicframework.com/)
[![Capacitor](https://img.shields.io/badge/Capacitor-7-119EFF?style=flat-square&logo=capacitor)](https://capacitorjs.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

---

## 📋 Descripción

GlobalScholar es una aplicación móvil híbrida desarrollada con **Ionic/Angular** que ayuda a estudiantes a encontrar becas internacionales mediante un sistema de matching inteligente que calcula la compatibilidad entre el perfil académico del usuario y los requisitos de cada beca.

### 🎯 Objetivo Principal

Implementar un algoritmo de recomendación personalizada que evalúa **cinco criterios ponderados**:

| Criterio | Ponderación |
|----------|-------------|
| Nivel Educativo | 20% |
| Promedio Académico (GPA) | 25% |
| Área de Estudio | 25% |
| Idiomas | 20% |
| Edad | 10% |

El sistema proporciona un **porcentaje de compatibilidad** para cada beca disponible en el catálogo.

---

## ✨ Características Implementadas

- ✅ **Sistema de Perfil**: Wizard de 4 pasos (datos personales, académicos, idiomas, confirmación)
- ✅ **Algoritmo de Matching**: Cálculo de compatibilidad con 5 criterios ponderados
- ✅ **Pantalla de Recomendaciones**: Becas ordenadas por porcentaje de compatibilidad
- ✅ **Búsqueda Avanzada**: Filtros por texto y país
- ✅ **Sistema de Favoritos**: Persistencia local con Ionic Storage
- ✅ **Vista Detallada**: Análisis completo de compatibilidad por requisito
- ✅ **Catálogo de Becas**: 20 becas internacionales reales

### 📱 Capturas de Pantalla

| Inicio | Búsqueda | Detalle |
|--------|----------|---------|
| Recomendaciones personalizadas | Filtros avanzados | Análisis de compatibilidad |

---

## 🛠️ Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### Obligatorios

| Herramienta | Versión Mínima | Enlace |
|-------------|----------------|--------|
| **Node.js** | v20.19+ o v22.12+ | [nodejs.org](https://nodejs.org/) |
| **npm** | v8.0+ | Incluido con Node.js |

### Para Android (Opcional)

| Herramienta | Descripción | Enlace |
|-------------|-------------|--------|
| **Android Studio** | Para compilar APK | [developer.android.com](https://developer.android.com/studio) |
| **Android SDK** | Platform 33 o 34 | Instalar desde Android Studio |
| **Java JDK** | Versión 17+ | [adoptium.net](https://adoptium.net/) |

### Verificar Instalación

```bash
# Verificar Node.js (debe ser v20.19+ o v22.12+)
node -v

# Verificar npm
npm -v

# Si usas nvm, cambiar a versión compatible
nvm use 22
# o instalar si no la tienes
nvm install 22
```

---

## 🚀 Instalación

### 1. Clonar o Descomprimir el Proyecto

```bash
# Si tienes el ZIP
unzip GlobalScholar-Completo.zip
cd GlobalScholar

# O si clonas desde repositorio
git clone <url-del-repo>
cd GlobalScholar
```

### 2. Instalar Dependencias

```bash
# Instalar todas las dependencias (puede tardar 3-5 minutos)
npm install
```

### 3. Ejecutar en Modo Desarrollo

```bash
# Iniciar servidor de desarrollo
npm start

# O con ionic CLI (si lo tienes instalado globalmente)
ionic serve
```

La aplicación se abrirá automáticamente en **http://localhost:8100**

---

## 📱 Compilar para Android

### 1. Sincronizar con Capacitor

```bash
# Compilar el proyecto web
npm run build

# Sincronizar con Android
npx cap sync android
```

### 2. Abrir en Android Studio

```bash
# Abre Android Studio automáticamente
npx cap open android
```

### 3. Generar APK

En Android Studio:
1. Ir a **Build > Build Bundle(s) / APK(s) > Build APK(s)**
2. Esperar la compilación (primera vez ~5-10 minutos)
3. El APK estará en: `android/app/build/outputs/apk/debug/app-debug.apk`

---

## 📁 Estructura del Proyecto

```
GlobalScholar/
├── src/
│   ├── app/
│   │   ├── models/                    # Definiciones TypeScript
│   │   │   └── scholarship.model.ts   # Interfaces de becas, perfil, etc.
│   │   │
│   │   ├── services/                  # Lógica de negocio
│   │   │   ├── matching.ts            # 🎯 Algoritmo de compatibilidad
│   │   │   ├── profile.ts             # Gestión de perfil de usuario
│   │   │   ├── scholarship.ts         # Carga y gestión de becas
│   │   │   ├── favorite.service.ts    # Sistema de favoritos
│   │   │   └── storage.ts             # Persistencia local
│   │   │
│   │   ├── tabs/                      # Pantallas principales
│   │   │   ├── home/                  # 🏠 Recomendaciones
│   │   │   ├── search/                # 🔍 Búsqueda con filtros
│   │   │   └── favorites/             # ❤️ Becas guardadas
│   │   │
│   │   └── pages/                     # Páginas auxiliares
│   │       ├── splash/                # Pantalla de inicio
│   │       ├── profile-creation/      # Wizard de perfil (4 pasos)
│   │       └── scholarship-detail/    # Detalle de beca
│   │
│   ├── assets/
│   │   └── data/
│   │       └── scholarships.json      # 📚 Catálogo de 20 becas
│   │
│   ├── theme/
│   │   └── variables.scss             # Variables de tema Ionic
│   │
│   └── global.scss                    # Estilos globales
│
├── android/                           # Proyecto Android (generado)
├── package.json                       # Dependencias del proyecto
├── capacitor.config.ts                # Configuración de Capacitor
├── angular.json                       # Configuración de Angular
└── tsconfig.json                      # Configuración de TypeScript
```

---

## 🔧 Archivos Clave para Modificar

| Archivo | Descripción |
|---------|-------------|
| `src/app/services/matching.ts` | Algoritmo de compatibilidad |
| `src/app/tabs/home/home.page.ts` | Pantalla de recomendaciones |
| `src/app/tabs/search/search.page.ts` | Pantalla de búsqueda |
| `src/assets/data/scholarships.json` | Agregar más becas aquí |
| `src/theme/variables.scss` | Personalizar colores y tema |

---

## 📜 Comandos Útiles

### Desarrollo

```bash
# Servidor de desarrollo (recarga automática)
npm start

# Compilar para producción
npm run build

# Ejecutar tests
npm test

# Linter
npm run lint
```

### Android

```bash
# Sincronizar cambios con Android
npx cap sync android

# Abrir en Android Studio
npx cap open android

# Ejecutar en dispositivo conectado
npx cap run android

# Compilar y ejecutar (todo en uno)
ionic capacitor run android
```

### Utilidades

```bash
# Limpiar caché de npm
npm cache clean --force

# Reinstalar dependencias
rm -rf node_modules package-lock.json
npm install

# Ver versiones instaladas
npm list --depth=0
```

---

## 🐛 Solución de Problemas

### ❌ Error: "Node.js version detected" (versión incorrecta)

```bash
# Instalar Node.js 22 con nvm
nvm install 22
nvm use 22

# Verificar versión
node -v  # Debe mostrar v22.x.x
```

### ❌ Error: "npm install failed"

```bash
# Limpiar y reinstalar
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### ❌ Error: "Permission denied" en macOS

```bash
# Remover atributos de cuarentena
xattr -cr node_modules

# Dar permisos de ejecución
chmod -R +x node_modules/.bin/
```

### ❌ Error: "Cannot find module @rollup/rollup-darwin-x64"

```bash
# Reinstalar dependencias con la versión correcta de Node
rm -rf node_modules package-lock.json
nvm use 22
npm install
```

### ❌ Error: "Android SDK not found"

1. Abrir Android Studio
2. Ir a **Tools > SDK Manager**
3. Instalar **Android SDK Platform 33 o 34**
4. Configurar variable de entorno:

```bash
# Agregar a ~/.zshrc o ~/.bashrc
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### ❌ Error: "Gradle sync failed" en Android Studio

1. Ir a **File > Invalidate Caches and Restart**
2. Esperar a que descargue dependencias de Gradle
3. Si persiste, actualizar Gradle en `android/gradle/wrapper/gradle-wrapper.properties`

### ❌ Cambios no se reflejan en el navegador

```bash
# Detener servidor (Ctrl+C) y reiniciar
npm start

# Limpiar caché del navegador
# Chrome: Ctrl+Shift+R (o Cmd+Shift+R en Mac)
```

---

## 🧪 Testing y Validación

### Probar el Sistema de Matching

1. Crear un perfil de prueba con datos específicos
2. Verificar que las becas se ordenen por % de compatibilidad
3. Comprobar que los filtros de búsqueda funcionen
4. Marcar favoritos y verificar persistencia

### Perfiles de Prueba Sugeridos

| Perfil | Nivel | Área | GPA | Idiomas | Resultado Esperado |
|--------|-------|------|-----|---------|-------------------|
| Ingeniero Junior | Licenciatura | Ingeniería | 8.5/10 | Inglés intermedio | Becas DAAD, KAUST, ETH |
| Humanista Senior | Maestría | Humanidades | 9.0/10 | Francés avanzado | Becas Eiffel, Chevening |
| Científico PhD | Doctorado | Ciencias | 9.5/10 | Inglés avanzado, Alemán básico | Becas Fulbright, Gates Cambridge |

---

## 📊 Estado del Proyecto

### Completado (70%)

- [x] Gestión completa de perfil de usuario
- [x] Algoritmo de matching con 5 criterios ponderados
- [x] Normalización de GPA entre diferentes escalas
- [x] Pantalla de inicio con recomendaciones
- [x] Búsqueda con filtros por texto y país
- [x] Sistema de favoritos con persistencia
- [x] Vista detallada con análisis de compatibilidad
- [x] Catálogo de 20 becas internacionales

### Pendiente (30%)

- [ ] Sistema de notificaciones locales
- [ ] Compartir becas en redes sociales
- [ ] Modo oscuro
- [ ] Soporte multi-idioma (i18n)
- [ ] Panel de estadísticas de uso
- [ ] Integración con APIs externas

---

## 📚 Recursos Útiles

| Recurso | Enlace |
|---------|--------|
| Documentación Ionic | [ionicframework.com/docs](https://ionicframework.com/docs) |
| Documentación Angular | [angular.io/docs](https://angular.io/docs) |
| Documentación Capacitor | [capacitorjs.com/docs](https://capacitorjs.com/docs) |
| Repositorio de Íconos | [ionic.io/ionicons](https://ionic.io/ionicons) |
| Stack Overflow | [stackoverflow.com/questions/tagged/ionic-framework](https://stackoverflow.com/questions/tagged/ionic-framework) |

---

## 👨‍💻 Desarrollo

### Tecnologías Utilizadas

- **Frontend**: Angular 20, Ionic 8, TypeScript
- **Mobile**: Capacitor 7 (iOS/Android)
- **Storage**: Ionic Storage (IndexedDB/SQLite)
- **Styling**: SCSS, Ionic Components

### Arquitectura

```
┌─────────────────────────────────────────────────────────┐
│                    Presentation Layer                    │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────┐ │
│  │  Home   │  │ Search  │  │Favorites│  │   Detail    │ │
│  │  Page   │  │  Page   │  │  Page   │  │    Page     │ │
│  └────┬────┘  └────┬────┘  └────┬────┘  └──────┬──────┘ │
└───────┼────────────┼────────────┼──────────────┼────────┘
        │            │            │              │
┌───────┴────────────┴────────────┴──────────────┴────────┐
│                     Service Layer                        │
│  ┌──────────────┐  ┌──────────────┐  ┌────────────────┐ │
│  │   Matching   │  │   Profile    │  │  Scholarship   │ │
│  │   Service    │  │   Service    │  │    Service     │ │
│  └──────────────┘  └──────────────┘  └────────────────┘ │
│  ┌──────────────┐  ┌──────────────┐                     │
│  │   Favorite   │  │   Storage    │                     │
│  │   Service    │  │   Service    │                     │
│  └──────────────┘  └──────────────┘                     │
└─────────────────────────────────────────────────────────┘
        │                    │
┌───────┴────────────────────┴────────────────────────────┐
│                      Data Layer                          │
│  ┌──────────────────┐  ┌──────────────────────────────┐ │
│  │ scholarships.json│  │    Ionic Storage (Local)     │ │
│  │   (20 becas)     │  │  (Perfil, Favoritos, etc.)   │ │
│  └──────────────────┘  └──────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## 📄 Licencia

Este proyecto fue desarrollado para la materia de **Programación Móvil**.

---

## 📞 Soporte

Si tienes problemas o preguntas:

1. Revisa la sección de [Solución de Problemas](#-solución-de-problemas)
2. Consulta la [documentación de Ionic](https://ionicframework.com/docs)
3. Busca en [Stack Overflow](https://stackoverflow.com/questions/tagged/ionic-framework)

---

**Última actualización:** Diciembre 2024  
**Versión:** 1.0.0

