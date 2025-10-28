import HomePage from '../pages/HomePage';

describe('Displays HomePage correctly', () => {
    beforeEach(() => {
        HomePage.visit();
    })

    it('Displays page info cards correctly', () => {
        HomePage.getEasyBookingCard().should('be.visible');
        HomePage.verifyBookingCardTxt();
        HomePage.getFlexibleHoursCard().should('be.visible');
        HomePage.verifyFlexibleHoursCardTxt();
        HomePage.getCancellationsCard().should('be.visible');
        HomePage.verifyCancellationsCardTxt();
    })

    it('Displays navigation buttons correctly', () => {
        HomePage.getBookMenuBtn().should('be.visible');
        HomePage.getBookNowBtn().should('be.visible');
        HomePage.getGroomerDashboardBtn().should('be.visible');
    })
})