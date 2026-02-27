# 📚 README.md - Proyecto Validador de Contraseñas

## 🧪 Testing en Vue 3 con Vite, Vitest y Cypress

**Profesor:** Christopher Espinoza  
**Curso:** Desarrollo Frontend con Vue  
**Institución:** ChileFacilitadores  
**Perfil:** [Christopher Espinoza - ChileFacilitadores](https://chilefacilitadores.cl/users/detail/cespinoza)

---

## 📋 Tabla de Contenidos
1. [Descripción del Proyecto](#-descripción-del-proyecto)
2. [Tecnologías Utilizadas](#-tecnologías-utilizadas)
3. [Requisitos Previos](#-requisitos-previos)
4. [Instalación Paso a Paso](#-instalación-paso-a-paso)
5. [Estructura del Proyecto](#-estructura-del-proyecto)
6. [Código del Componente](#-código-del-componente)
7. [Pruebas Unitarias con Vitest](#-pruebas-unitarias-con-vitest)
8. [Pruebas E2E con Cypress](#-pruebas-e2e-con-cypress)
9. [Comandos Útiles](#-comandos-útiles)
10. [Explicación de las Pruebas](#-explicación-de-las-pruebas)
11. [Solución de Problemas Comunes](#-solución-de-problemas-comunes)
12. [Ejercicios para Practicar](#-ejercicios-para-practicar)
13. [Rúbrica de Evaluación](#-rúbrica-de-evaluación)

---

## 🎯 Descripción del Proyecto

Este proyecto es un **validador de contraseñas** desarrollado con **Vue 3** que sirve como ejemplo práctico para aprender:

- **Configuración profesional** de un proyecto Vue con Vite
- **Pruebas unitarias** con Vitest y Vue Test Utils
- **Pruebas end-to-end (E2E)** con Cypress
- **Calidad de código** con ESLint
- **Metodología TDD** (Test-Driven Development)

La aplicación valida contraseñas en tiempo real verificando:
- ✅ Mínimo 8 caracteres
- ✅ Al menos un número

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Vue 3** | ^3.5.13 | Framework frontend |
| **Vite** | ^6.2.0 | Build tool y servidor de desarrollo |
| **Vitest** | ^3.0.9 | Framework de testing unitario |
| **Vue Test Utils** | ^2.4.6 | Montaje de componentes para pruebas |
| **Cypress** | ^15.11.0 | Pruebas end-to-end |
| **ESLint** | ^9.21.0 | Linting y calidad de código |
| **jsdom** | ^26.0.0 | Simulación de navegador en Node.js |

---

## 📦 Requisitos Previos

- **Node.js** (v18 o superior)
- **npm** (v9 o superior) o **yarn**
- **Git** (opcional, para control de versiones)
- **Navegador web** (Chrome, Edge, etc.)

Para verificar tu instalación:
```bash
node --version
npm --version
```

---

## 🚀 Instalación Paso a Paso

### Paso 1: Crear el proyecto con Vite

```bash
# Crear proyecto con template de Vue
npm create vite@latest validador-passwords -- --template vue

# Entrar al directorio
cd validador-passwords

# Instalar dependencias base
npm install
```

### Paso 2: Instalar dependencias de testing

```bash
# Testing unitario
npm install -D vitest @vue/test-utils jsdom

# Interfaz gráfica y cobertura para Vitest
npm install -D @vitest/ui @vitest/coverage-v8

# Pruebas E2E con Cypress
npm install -D cypress @cypress/vite-dev-server

# Utilidad para iniciar servidor y pruebas juntas
npm install -D start-server-and-test

# Linting
npm install -D eslint @eslint/js globals eslint-plugin-vue
```

### Paso 3: Configurar scripts en package.json

Modifica el archivo `package.json` agregando:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "vitest",
  "test:ui": "vitest --ui",
  "test:coverage": "vitest --coverage",
  "lint": "eslint . --ext .vue,.js --fix",
  "cypress:open": "cypress open",
  "cypress:run": "cypress run",
  "test:e2e": "start-server-and-test dev http://localhost:5173 cypress:open",
  "test:e2e:ci": "start-server-and-test dev http://localhost:5173 cypress:run"
}
```

### Paso 4: Crear estructura de carpetas

```bash
# Carpetas para pruebas unitarias
mkdir src\components
mkdir src\tests

# Carpetas para pruebas E2E
mkdir cypress
mkdir cypress\e2e
mkdir cypress\support
mkdir cypress\fixtures
```

### Paso 5: Configurar Vitest

Crea `vitest.config.js` en la raíz:

```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'jsdom',
  },
})
```

### Paso 6: Configurar Cypress

Crea `cypress.config.js` en la raíz:

```javascript
import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    supportFile: 'cypress/support/e2e.js',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    viewportWidth: 1280,
    viewportHeight: 720,
    video: true,
    screenshotOnRunFailure: true,
  },
})
```

### Paso 7: Configurar ESLint

Crea `eslint.config.js` en la raíz:

```javascript
import globals from "globals";
import pluginJs from "@eslint/js";
import pluginVue from "eslint-plugin-vue";

export default [
  {
    files: ["**/*.{js,mjs,cjs,vue}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        process: "readonly"
      },
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module"
      }
    }
  },
  pluginJs.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  {
    rules: {
      "vue/multi-word-component-names": "off",
      "no-console": process.env.NODE_ENV === "production" ? "warn" : "off",
      "no-debugger": process.env.NODE_ENV === "production" ? "warn" : "off"
    }
  }
];
```

### Paso 8: Crear archivo de soporte para Cypress

Crea `cypress/support/e2e.js`:

```javascript
// Comandos personalizados pueden ir aquí
// Ejemplo: Cypress.Commands.add('login', (email, password) => { ... })
```

---

## 📁 Estructura del Proyecto

```
validador-passwords/
├── src/
│   ├── components/
│   │   └── PasswordValidator.vue      # Componente principal
│   ├── tests/
│   │   └── PasswordValidator.spec.js  # Tests unitarios
│   ├── App.vue                         # Componente raíz
│   ├── main.js                          # Punto de entrada
│   └── style.css                         # Estilos globales
├── cypress/
│   ├── e2e/
│   │   └── validador.cy.js              # Tests E2E
│   ├── support/
│   │   └── e2e.js                        # Soporte Cypress
│   └── fixtures/
│       └── example.json                   # Datos de ejemplo
├── cypress.config.js                       # Configuración Cypress
├── vitest.config.js                         # Configuración Vitest
├── eslint.config.js                          # Configuración ESLint
├── index.html                                 # HTML principal
├── package.json                                # Dependencias y scripts
└── README.md                                   # Este archivo
```

---

## 💻 Código del Componente

### `src/components/PasswordValidator.vue`

```vue
<template>
  <div class="validator">
    <h2>Validador de Contraseñas</h2>
    <input 
      type="password" 
      v-model="password" 
      placeholder="Escribe tu contraseña"
      class="password-input"
    />
    <div v-if="message" :class="messageClass">
      {{ message }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const password = ref('')

const validationResult = computed(() => {
  if (password.value.length < 8) {
    return { text: '❌ Mínimo 8 caracteres', class: 'error' }
  }
  if (!/\d/.test(password.value)) {
    return { text: '❌ Debe incluir al menos un número', class: 'error' }
  }
  return { text: '✅ Contraseña válida', class: 'success' }
})

const message = computed(() => validationResult.value.text)
const messageClass = computed(() => validationResult.value.class)
</script>

<style scoped>
.validator {
  max-width: 400px;
  margin: 2rem auto;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-family: Arial, sans-serif;
}
.password-input {
  width: 100%;
  padding: 8px;
  margin: 1rem 0;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.error {
  color: #dc3545;
  padding: 8px;
  background: #f8d7da;
  border-radius: 4px;
  margin-top: 0.5rem;
}
.success {
  color: #28a745;
  padding: 8px;
  background: #d4edda;
  border-radius: 4px;
  margin-top: 0.5rem;
}
</style>
```

### `src/App.vue`

```vue
<script setup>
import PasswordValidator from './components/PasswordValidator.vue'
</script>

<template>
  <div id="app">
    <PasswordValidator />
  </div>
</template>

<style>
#app {
  font-family: Arial, Helvetica, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  margin-top: 60px;
}
</style>
```

### `src/main.js`

```javascript
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')
```

---

## 🧪 Pruebas Unitarias con Vitest

### `src/tests/PasswordValidator.spec.js`

```javascript
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import PasswordValidator from '../components/PasswordValidator.vue'

describe('PasswordValidator.vue', () => {
  it('debe mostrar error si la contraseña tiene menos de 8 caracteres', () => {
    const wrapper = mount(PasswordValidator)
    const input = wrapper.find('input')
    
    input.setValue('1234567')
    
    const errorMsg = wrapper.find('.error')
    expect(errorMsg.exists()).toBe(true)
    expect(errorMsg.text()).toContain('❌ Mínimo 8 caracteres')
  })

  it('debe mostrar éxito si la contraseña es válida (8+ chars y número)', async () => {
    const wrapper = mount(PasswordValidator)
    const input = wrapper.find('input')
    
    await input.setValue('password123')
    await wrapper.vm.$nextTick()
    
    const successMsg = wrapper.find('.success')
    expect(successMsg.exists()).toBe(true)
    expect(successMsg.text()).toContain('✅ Contraseña válida')
  })

  it('debe actualizar el mensaje en tiempo real mientras el usuario escribe', async () => {
    const wrapper = mount(PasswordValidator)
    const input = wrapper.find('input')
    
    await input.setValue('corto')
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.error').exists()).toBe(true)
    
    await input.setValue('ahoraesvalida123')
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.success').exists()).toBe(true)
  })
})
```

---

## 🌐 Pruebas E2E con Cypress

### `cypress/e2e/validador.cy.js`

```javascript
describe('Validador de Contraseñas - Pruebas E2E', () => {
  
  beforeEach(() => {
    cy.visit('/')
  })

  it('debe mostrar el título correctamente', () => {
    cy.contains('h2', 'Validador de Contraseñas').should('be.visible')
  })

  it('debe mostrar error cuando la contraseña es muy corta', () => {
    cy.get('input[type="password"]').type('1234567')
    cy.get('.error').should('be.visible')
    cy.get('.error').should('contain', '❌ Mínimo 8 caracteres')
  })

  it('debe mostrar error cuando la contraseña no tiene números', () => {
    cy.get('input[type="password"]').type('abcdefghi')
    cy.get('.error').should('be.visible')
    cy.get('.error').should('contain', '❌ Debe incluir al menos un número')
  })

  it('debe mostrar éxito cuando la contraseña es válida', () => {
    cy.get('input[type="password"]').type('password123')
    cy.get('.success').should('be.visible')
    cy.get('.success').should('contain', '✅ Contraseña válida')
  })

  it('debe actualizar el mensaje en tiempo real mientras se escribe', () => {
    cy.get('input[type="password"]').type('corto')
    cy.get('.error').should('be.visible')
    
    cy.get('input[type="password"]').clear()
    cy.get('input[type="password"]').type('ahoraesvalida123')
    cy.get('.success').should('be.visible')
  })

  it('debe permitir borrar y escribir nuevamente', () => {
    cy.get('input[type="password"]').type('temp1234')
    cy.get('.success').should('be.visible')
    
    cy.get('input[type="password"]').clear()
    cy.get('input[type="password"]').type('corto')
    cy.get('.error').should('be.visible')
  })
})
```

---

## 🛠️ Comandos Útiles

### Desarrollo
```bash
# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de la build
npm run preview
```

### Pruebas Unitarias
```bash
# Ejecutar pruebas (modo watch)
npm run test

# Interfaz gráfica de Vitest
npm run test:ui

# Ver cobertura de código
npm run test:coverage
```

### Pruebas E2E
```bash
# Modo interactivo (abre interfaz gráfica)
npm run test:e2e

# Modo headless (para CI/CD)
npm run test:e2e:ci

# Abrir Cypress directamente
npm run cypress:open

# Ejecutar Cypress en modo headless
npm run cypress:run
```

### Calidad de Código
```bash
# Ejecutar linter y corregir errores automáticos
npm run lint
```

### Todo en uno
```bash
# Flujo completo de calidad
npm run lint && npm run test && npm run test:e2e:ci
```

---

## 📖 Explicación de las Pruebas

### Pruebas Unitarias (Vitest)

| Test | Descripción | Verificación |
|------|-------------|--------------|
| `debe mostrar error si la contraseña tiene menos de 8 caracteres` | Escribe "1234567" (7 caracteres) | Aparece mensaje de error `.error` |
| `debe mostrar éxito si la contraseña es válida` | Escribe "password123" (11 caracteres + números) | Aparece mensaje de éxito `.success` |
| `debe actualizar el mensaje en tiempo real` | Cambia de "corto" a "ahoraesvalida123" | Mensaje cambia de error a éxito |

### Pruebas E2E (Cypress)

| Test | Descripción | Verificación |
|------|-------------|--------------|
| `debe mostrar el título correctamente` | Visita la página | Título "Validador de Contraseñas" visible |
| `error cuando la contraseña es muy corta` | Escribe "1234567" | Mensaje de error visible |
| `error cuando no tiene números` | Escribe "abcdefghi" | Mensaje de error visible |
| `éxito cuando es válida` | Escribe "password123" | Mensaje de éxito visible |
| `actualiza mensaje en tiempo real` | Cambia de inválida a válida | Mensaje se actualiza |
| `permite borrar y escribir nuevamente` | Borra y escribe nueva contraseña | Validación funciona después de borrar |

---

## ⚠️ Solución de Problemas Comunes

| Error | Causa | Solución |
|-------|-------|----------|
| `expected '❌ Mínimo...' to contain 'mínimo...'` | Diferencia de mayúsculas | Usar texto exacto en la prueba: `❌ Mínimo 8 caracteres` |
| `expected .success to be visible` | Contraseña no cumple requisitos | Verificar que tenga 8+ caracteres Y al menos un número |
| `ReferenceError: module is not defined` | ESLint mal configurado | Usar `eslint.config.js` con sintaxis ES Module |
| Chrome se cierra inesperadamente | Problema en Windows | Usar `npm run test:e2e:ci` en lugar de modo interactivo |
| `Port 5173 is in use` | Puerto ocupado | Vite usa automáticamente el siguiente puerto disponible |
| `Cannot find module 'vitest'` | Dependencias no instaladas | Ejecutar `npm install -D vitest` |

### Soluciones específicas

**Error en pruebas E2E con contraseñas:**
```javascript
// MAL - 'temp123' tiene 7 caracteres
cy.get('input').type('temp123')
cy.get('.success').should('be.visible') // Fallará

// BIEN - 'temp1234' tiene 8 caracteres
cy.get('input').type('temp1234')
cy.get('.success').should('be.visible') // Pasará
```

**Error de ESLint:**
```bash
# Si tienes error "module is not defined"
# Elimina .eslintrc.js y usa eslint.config.js
del .eslintrc.js
# Crea eslint.config.js con el código proporcionado arriba
```

---

## 💡 Ejercicios para Practicar

### Ejercicio 1: Agregar validación de mayúsculas
Modifica el validador para que también requiera al menos una letra mayúscula.

**Pasos:**
1. Primero escribe la prueba E2E
2. Luego escribe la prueba unitaria
3. Finalmente implementa el código

### Ejercicio 2: Agregar contador de caracteres
Muestra un contador "X/8 caracteres" debajo del input.

**Prueba sugerida:**
```javascript
it('debe mostrar contador de caracteres', () => {
  cy.get('input').type('hola')
  cy.contains('4/8 caracteres').should('be.visible')
})
```

### Ejercicio 3: Validar contraseñas vacías
Asegurar que con input vacío no se muestre ningún mensaje.

### Ejercicio 4: Botón para mostrar/ocultar contraseña
Agrega un botón "Mostrar" que cambie el tipo del input de "password" a "text".

### Ejercicio 5: Medir cobertura
Ejecuta `npm run test:coverage` y asegura que todas las líneas del componente estén cubiertas.

---

## 📊 Rúbrica de Evaluación

| Criterio | Excelente (5 pts) | Bueno (3 pts) | Insuficiente (0 pts) |
|----------|-------------------|---------------|----------------------|
| **Configuración del entorno** | Todos los scripts funcionan perfectamente | Algunos scripts tienen errores | No se completó la instalación |
| **Pruebas unitarias** | 3/3 pruebas pasan | 2/3 pruebas pasan | Menos de 2 pruebas |
| **Pruebas E2E** | 6/6 pruebas pasan | 4-5/6 pruebas pasan | Menos de 4 pruebas |
| **Calidad de código (Lint)** | 0 errores, 0 warnings | 0 errores, algunos warnings | Errores de linting |
| **Estructura del proyecto** | Organización profesional | Estructura aceptable | Archivos desorganizados |
| **README y documentación** | README completo y claro | README básico | Sin README |
| **Repositorio GitHub** | Commits claros, sin node_modules | Repositorio con algunos errores | No entregó repositorio |

**Puntaje total: 35 puntos**

---

## 🎓 Conceptos Clave Aprendidos

### 1. **Pruebas Unitarias**
- Prueban componentes de forma aislada
- Rápidas (milisegundos)
- Usan `mount()` de Vue Test Utils
- Requieren `nextTick()` para actualizaciones

### 2. **Pruebas E2E**
- Prueban flujos completos de usuario
- Lentas (segundos) pero completas
- Interactúan con navegador real
- Usan comandos como `cy.get()`, `cy.type()`, `cy.should()`

### 3. **TDD (Test-Driven Development)**
1. **RED**: Escribir prueba que falla
2. **GREEN**: Implementar código mínimo para que pase
3. **REFACTOR**: Mejorar código manteniendo pruebas verdes

### 4. **Calidad de Código**
- ESLint mantiene consistencia
- Reglas personalizables
- Integración con editores

---

## 🔗 Recursos Adicionales

- [Documentación de Vue 3](https://vuejs.org/)
- [Vitest](https://vitest.dev/)
- [Vue Test Utils](https://test-utils.vuejs.org/)
- [Cypress Documentation](https://docs.cypress.io/)
- [ESLint](https://eslint.org/)

---

## 👨‍🏫 Créditos

**Christopher Espinoza**  
Ingeniero Analista Informático  
Relator Experto SENCE (REUF)  
Especialista en Desarrollo Frontend y Ciberseguridad

[![Perfil ChileFacilitadores](https://img.shields.io/badge/ChileFacilitadores-Profesor-blue)](https://chilefacilitadores.cl/users/detail/cespinoza)

---

## 📝 Licencia

Este material educativo es de uso exclusivo para el curso "Desarrollo de Aplicaciones Front-end con Framework Vue" de ChileFacilitadores.

---

**¡Felicitaciones!** Has completado la configuración de un entorno profesional de testing para Vue 3. Ahora tienes las herramientas para escribir código más confiable y mantenible. 🚀

# Vue 3 + Vite

This template should help get you started developing with Vue 3 in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about IDE Support for Vue in the [Vue Docs Scaling up Guide](https://vuejs.org/guide/scaling-up/tooling.html#ide-support).
