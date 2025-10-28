import HomePageTxt from '../fixtures/homePageTxt';

const GROOMER_DASHBOARD_BTN = '[data-cy="nav-groomer-dashboard"]';
const BOOK_MENU_BTN = '[data-cy="nav-book-appointment"]';
const BOOK_NOW_BTN = '[data-cy="hero-book-now"]';
const EASY_BOOKING_CARD = '[data-cy="feature-card-easy-booking"]';
const FLEXIBLE_HOURS_CARD = '[data-cy="feature-card-flexible-hours"]';
const CANCELLATIONS_CARD = '[data-cy="feature-card-cancellation"]';

class HomePage {

    visit() {
        cy.visit('/');
        cy.url().should('include', 'pamper-paws-planner.lovable.app');
    }

    getBookNowBtn() {
        return cy.get(BOOK_NOW_BTN);
    }

    getBookMenuBtn() {
        return cy.get(BOOK_MENU_BTN);
    }

    getGroomerDashboardBtn() {
        return cy.get(GROOMER_DASHBOARD_BTN);
    }

    getEasyBookingCard() {
        return cy.get(EASY_BOOKING_CARD);
    }

    verifyBookingCardTxt() {
        this.getEasyBookingCard().within(() => {
            cy.get('h3').should('contain.text', HomePageTxt.BOOKING_CARD);
            cy.get('p').should('contain.text', HomePageTxt.BOOKING_CARD_DESCRIPTION);
        });
    }

    getFlexibleHoursCard() {
        return cy.get(FLEXIBLE_HOURS_CARD);
    }

    verifyFlexibleHoursCardTxt() {
        this.getFlexibleHoursCard().within(() => {
            cy.get('h3').should('contain.text', HomePageTxt.FLEXIBLE_HOURS_CARD);
            cy.get('p').should('contain.text', HomePageTxt.FLEXIBLE_HOURS_CARD_DESCRIPTION);
        });
    }

    getCancellationsCard() {
        return cy.get(CANCELLATIONS_CARD);
    }

    verifyCancellationsCardTxt() {
        this.getCancellationsCard().within(() => {
            cy.get('h3').should('contain.text', HomePageTxt.CANCELLATIONS_CARD);
            cy.get('p').should('contain.text', HomePageTxt.CANCELLATIONS_CARD_DESCRIPTION);
        });
    }

    bookAppointmentMenu() {
        cy.get(BOOK_MENU_BTN).click();
    }

    bookAppointmentCenter() {
        cy.get(BOOK_NOW_BTN).click();
    }

    openGroomersDashboard() {
        cy.get(GROOMER_DASHBOARD_BTN).click();
    }
}

export default new HomePage();