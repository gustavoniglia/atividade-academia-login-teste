describe("Tela de login - Forum Hipertrofia.org", function () {

    beforeEach(function () {

        cy.visit("https://www.hipertrofia.org/forum")


    })

    it("deve fazer login com sucesso", function () {
        cy.get('#elUserSignIn').click()
        cy.get('#login_popup_email').type('marcela-barreira@tuamaeaquelaursa.com')
        cy.get('#login_popup_password').type('~9E;E9=+U;$g_r3')
        cy.contains('button[name="_processLogin"][value="usernamepassword"]', 'Entrar').click();

        cy.url().should('include', '_fromLogin=1')
        
    })

    
})