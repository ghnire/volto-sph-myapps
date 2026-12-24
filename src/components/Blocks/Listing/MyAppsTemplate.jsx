import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';

import ConditionalLink from '@plone/volto/components/manage/ConditionalLink/ConditionalLink';
import Component from '@plone/volto/components/theme/Component/Component';
import { flattenToAppURL } from '@plone/volto/helpers/Url/Url';
import MyAppsConfig from '../../MyApps/MyAppsConfig';
import Icon from '@plone/volto/components/theme/Icon/Icon';
import settingsSVG from '@plone/volto/icons/settings.svg';

const MyAppsTemplate = ({ items, isEditMode }) => {
  const [appUids, setAppUids] = useState(null);
  const [error, setError] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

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
          {selectedApps.map((item) => (
            <div
              className="listing-item listing-app-compact"
              key={item.UID}
            >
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
};

export default MyAppsTemplate;