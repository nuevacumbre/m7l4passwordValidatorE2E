describe('Validador de Contraseñas - Pruebas E2E', () => {
  
  beforeEach(() => {
    // Visitar la aplicación antes de cada prueba
    cy.visit('/')
  })

  it('debe mostrar el título correctamente', () => {
    cy.contains('h2', 'Validador de Contraseñas').should('be.visible')
  })

  it('debe mostrar error cuando la contraseña es muy corta', () => {
    // Escribir contraseña corta
    cy.get('input[type="password"]').type('1234567')
    
    // Verificar mensaje de error
    cy.get('.error').should('be.visible')
    cy.get('.error').should('contain', '❌ Mínimo 8 caracteres')
  })

  it('debe mostrar error cuando la contraseña no tiene números', () => {
    // Escribir contraseña sin números (pero con 8+ caracteres)
    cy.get('input[type="password"]').type('abcdefghi')
    
    // Verificar mensaje de error
    cy.get('.error').should('be.visible')
    cy.get('.error').should('contain', '❌ Debe incluir al menos un número')
  })

  it('debe mostrar éxito cuando la contraseña es válida', () => {
    // Escribir contraseña válida (8+ caracteres y con número)
    cy.get('input[type="password"]').type('password123')
    
    // Verificar mensaje de éxito
    cy.get('.success').should('be.visible')
    cy.get('.success').should('contain', '✅ Contraseña válida')
  })

  it('debe actualizar el mensaje en tiempo real mientras se escribe', () => {
    // Comenzar con contraseña corta
    cy.get('input[type="password"]').type('corto')
    cy.get('.error').should('be.visible')
    
    // Limpiar y escribir contraseña válida
    cy.get('input[type="password"]').clear()
    cy.get('input[type="password"]').type('ahoraesvalida123')
    cy.get('.success').should('be.visible')
  })

  it('debe permitir borrar y escribir nuevamente', () => {
    const input = cy.get('input[type="password"]')
    
    input.type('temp1234')
    cy.get('.success').should('be.visible')
    
    input.clear()
    input.type('corto')
    cy.get('.error').should('be.visible')
  })
})
