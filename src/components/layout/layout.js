import PropTypes from 'prop-types';
import Footer from './footer';
import WhatsAppButton from './whatsapp';

export * from '../scroll';

function Layout({ children }) {
    return (
        <>
            <main>{children}</main>
            <Footer />
            <WhatsAppButton offset={40} />
        </>
    );
}

Layout.propTypes = {
    children: PropTypes.instanceOf(Object).isRequired,
};

export default Layout;
