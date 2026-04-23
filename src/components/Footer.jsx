import React from 'react';
import PropTypes from 'prop-types';
import { sendTrackEvent } from '@edx/frontend-platform/analytics';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faFacebookF,
  faInstagram,
  faXTwitter,
  faYoutube,
} from '@fortawesome/free-brands-svg-icons';

const EVENT_NAMES = {
  FOOTER_LINK: 'edx.bi.footer.link',
};

const SiteFooter = ({
  supportedLanguages,
  onLanguageSelected,
  logo,
}) => {
  const hasLegacyLanguageConfig = supportedLanguages.length > 0 && typeof onLanguageSelected === 'function';
  const hasLegacyLogoConfig = Boolean(logo);

  const externalLinkClickHandler = (event, labelOverride) => {
    const label = event.currentTarget.getAttribute('href');
    const eventName = EVENT_NAMES.FOOTER_LINK;
    const properties = {
      category: 'outbound_link',
      label: labelOverride || label,
    };
    sendTrackEvent(eventName, properties);
  };

  return (
    <footer
      role="contentinfo"
      className="footer mylango-footer"
      data-has-legacy-language-selector={hasLegacyLanguageConfig}
      data-has-legacy-logo={hasLegacyLogoConfig}
    >
      <div className="mylango-footer__container">
        <p className="mylango-footer__copyright">
          &copy; {new Date().getFullYear()}{' '}
          <span className="mylango-footer__brand">MyLanGo</span>
          <span>. All rights reserved</span>
        </p>
        <div className="mylango-footer__social">
          <span className="mylango-footer__social-title">
            Connect with us
          </span>
          <div className="mylango-footer__social-links">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mylango-footer__social-link"
              aria-label="Facebook"
              onClick={(event) => externalLinkClickHandler(event, 'Facebook')}
            >
              <FontAwesomeIcon icon={faFacebookF} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mylango-footer__social-link"
              aria-label="Instagram"
              onClick={(event) => externalLinkClickHandler(event, 'Instagram')}
            >
              <FontAwesomeIcon icon={faInstagram} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mylango-footer__social-link"
              aria-label="X"
              onClick={(event) => externalLinkClickHandler(event, 'X')}
            >
              <FontAwesomeIcon icon={faXTwitter} />
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mylango-footer__social-link"
              aria-label="YouTube"
              onClick={(event) => externalLinkClickHandler(event, 'YouTube')}
            >
              <FontAwesomeIcon icon={faYoutube} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

SiteFooter.propTypes = {
  logo: PropTypes.string,
  onLanguageSelected: PropTypes.func,
  supportedLanguages: PropTypes.arrayOf(PropTypes.shape({
    label: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
  })),
};

SiteFooter.defaultProps = {
  logo: undefined,
  onLanguageSelected: undefined,
  supportedLanguages: [],
};

export default SiteFooter;
export { EVENT_NAMES };
