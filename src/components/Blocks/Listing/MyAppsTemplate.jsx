import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

import ConditionalLink from '@plone/volto/components/manage/ConditionalLink/ConditionalLink';
import Component from '@plone/volto/components/theme/Component/Component';
import { flattenToAppURL } from '@plone/volto/helpers/Url/Url';
import MyAppsConfig from '../../MyApps/MyAppsConfig';
import Icon from '@plone/volto/components/theme/Icon/Icon';
import settingsSVG from '@plone/volto/icons/settings.svg';
import { Pagination } from 'semantic-ui-react';

const MyAppsTemplate = ({ items, isEditMode, batchSize = 25 }) => {
  const [appUids, setAppUids] = useState(null);
  const [error, setError] = useState(false);
  const [showConfig, setShowConfig] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const controller = new AbortController();

    fetch('/++api++/@my-apps', {
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
      },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to load My Apps preferences');
        }
        return response.json();
      })
      .then((data) => {
        setAppUids(data.effective_app_uids || []);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(true);
        }
      });

    return () => controller.abort();
  }, []);

  if (error) {
    return <div>Unable to load My Apps.</div>;
  }

  if (appUids === null) {
    return <div>Loading My Apps...</div>;
  }

  const itemsByUid = new Map(items.map((item) => [item.UID, item]));

  const selectedApps = appUids
    .map((uid) => itemsByUid.get(uid))
    .filter(Boolean);
  const totalApps = selectedApps.length;
  const totalPages = Math.ceil(totalApps / batchSize);

  const startIndex = (currentPage - 1) * batchSize;
  const endIndex = Math.min(startIndex + batchSize, totalApps);

  const paginatedApps = selectedApps.slice(startIndex, endIndex);
  return (
    <>
      <div className="listing-app-items">
        <div className="my-apps-header">
          <h2 className="heading">My Apps</h2>
          {!isEditMode && (
            <button
              type="button"
              className="my-apps-configure-button"
              onClick={() => setShowConfig(true)}
              aria-label="Configure My Apps"
              title="Configure My Apps"
            >
              <Icon name={settingsSVG} size="20px" />
            </button>
          )}
        </div>

        <div className="items">
          {paginatedApps.map((item) => (
            <div className="listing-item listing-app-compact" key={item.UID}>
              <ConditionalLink
                openLinkInNewTab={item.opennew}
                to={flattenToAppURL(item.applink)}
                condition={!isEditMode}
              >
                <Component
                  componentName="PreviewImage"
                  item={item}
                  alt=""
                  className="listing-app-icon"
                />

                <div className="listing-body">
                  <span className="listing-app-title">
                    {item.title || item.id}
                  </span>
                </div>
              </ConditionalLink>
            </div>
          ))}
        </div>
        {totalPages > 1 && (
          <div className="pagination-wrapper">
            <Pagination
              className="desktop-pagination"
              activePage={currentPage}
              totalPages={totalPages}
              onPageChange={(event, { activePage }) => {
                setCurrentPage(activePage);
              }}
              firstItem={null}
              lastItem={null}
              prevItem={{
                content: '‹',
                'aria-disabled': currentPage === 1,
                className: currentPage === 1 ? 'disabled' : '',
              }}
              nextItem={{
                content: '›',
                'aria-disabled': currentPage === totalPages,
                className: currentPage === totalPages ? 'disabled' : '',
              }}
            />

            <p className="total">
              Results {startIndex + 1}–{endIndex} of {totalApps}
            </p>
          </div>
        )}
      </div>
      {showConfig && (
        <MyAppsConfig
          items={items}
          selectedUids={appUids}
          onClose={() => setShowConfig(false)}
          onSaved={(savedUids) => {
            setAppUids(savedUids);
            setShowConfig(false);
          }}
        />
      )}
    </>
  );
};

MyAppsTemplate.propTypes = {
  items: PropTypes.arrayOf(PropTypes.any).isRequired,
  isEditMode: PropTypes.bool,
  batchSize: PropTypes.number,
};

export default MyAppsTemplate;
