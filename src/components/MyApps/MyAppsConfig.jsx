import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Button, Modal } from 'semantic-ui-react';

const MyAppsConfig = ({ items, selectedUids, onClose, onSaved }) => {
  const [draftUids, setDraftUids] = useState([...selectedUids]);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const moveApp = (index, direction) => {
    const target = index + direction;

    if (target < 0 || target >= draftUids.length) {
      return;
    }

    setDraftUids((current) => {
      const updated = [...current];
      [updated[index], updated[target]] = [
      updated[target],
      updated[index],
      ];
      return updated;
    });
  };

  const removeApp = (uid) => {
    setDraftUids((current) =>
        current.filter((itemUid) => itemUid !== uid),
    );
  };

  const addApp = (uid) => {
    setDraftUids((current) =>
        current.includes(uid) ? current : [...current, uid],
    );
  };

  const saveApps = async () => {
    setSaving(true);
    setSaveError('');

    try {
        const response = await fetch('/++api++/@my-apps', {
        method: 'PATCH',
        credentials: 'same-origin',
        headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
        },
        body: JSON.stringify({
            app_uids: draftUids,
        }),
        });

        if (!response.ok) {
        throw new Error('Unable to save My Apps preferences.');
        }

        const data = await response.json();
        onSaved(data.app_uids);
    } catch (error) {
        setSaveError(error.message);
    } finally {
        setSaving(false);
    }
  };

const resetApps = async () => {
  setSaving(true);
  setSaveError('');

  try {
    const response = await fetch('/++api++/@my-apps', {
      method: 'PATCH',
      credentials: 'same-origin',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({ reset: true }),
    });

    if (!response.ok) {
      throw new Error('Unable to reset My Apps preferences.');
    }

    const preferencesResponse = await fetch('/++api++/@my-apps', {
      credentials: 'same-origin',
      headers: {
        Accept: 'application/json',
      },
    });

    if (!preferencesResponse.ok) {
      throw new Error('Unable to reload default applications.');
    }

    const preferences = await preferencesResponse.json();

    onSaved(preferences.effective_app_uids);
  } catch (error) {
    setSaveError(error.message);
  } finally {
    setSaving(false);
  }
};

  const itemsByUid = new Map(items.map((item) => [item.UID, item]));

  const selectedApps = draftUids
    .map((uid) => itemsByUid.get(uid))
    .filter(Boolean);

  return (
    <Modal
      open
      onClose={onClose}
      closeIcon
      size="small"
      aria-labelledby="my-apps-config-title"
    >
      <Modal.Header id="my-apps-config-title">
        Configure My Apps
      </Modal.Header>

      <Modal.Content>
        <p>
          Select which applications appear in My Apps and arrange them in
          your preferred order.
        </p>

        <h3>My applications</h3>

        {selectedApps.length === 0 ? (
          <p>No applications selected.</p>
        ) : (
          <ul className="my-apps-selected">
            {selectedApps.map((item, index) => (
              <li key={item.UID}>
                <span>{item.title || item.id}</span>

                <Button
                    type="button"
                    size="mini"
                    disabled={index === 0}
                    onClick={() => moveApp(index, -1)}
                    aria-label={`Move ${item.title} up`}
                >
                    ↑
                </Button>

                <Button
                    type="button"
                    size="mini"
                    disabled={index === selectedApps.length - 1}
                    onClick={() => moveApp(index, 1)}
                    aria-label={`Move ${item.title} down`}
                >
                    ↓
                </Button>

                <Button
                    type="button"
                    size="mini"
                    onClick={() => removeApp(item.UID)}
                    aria-label={`Remove ${item.title || item.id}`}
                    >
                    Remove
                </Button>
              </li>
            ))}
          </ul>
        )}

        <h3>Available applications</h3>

        {items.filter((item) => !draftUids.includes(item.UID)).length === 0 ? (
        <p>All available applications are selected.</p>
        ) : (
        <ul className="my-apps-available">
            {items
            .filter((item) => !draftUids.includes(item.UID))
            .map((item) => (
                <li key={item.UID}>
                <span>{item.title || item.id}</span>

                <Button
                    type="button"
                    size="mini"
                    onClick={() => addApp(item.UID)}
                    aria-label={`Add ${item.title || item.id}`}
                >
                    Add
                </Button>
                </li>
            ))}
        </ul>
        )}
      </Modal.Content>
      {saveError && (
        <Modal.Content>
            <p role="alert">{saveError}</p>
        </Modal.Content>
      )}
      <Modal.Actions>
        <Button
            type="button"
            onClick={resetApps}
            disabled={saving}
            floated="left"
        >
            Reset to defaults
        </Button>

        <Button type="button" onClick={onClose} disabled={saving}>
            Cancel
        </Button>

        <Button
            type="button"
            primary
            loading={saving}
            disabled={saving}
            onClick={saveApps}
        >
            Save
        </Button>
      </Modal.Actions>
    </Modal>
  );
};

MyAppsConfig.propTypes = {
  items: PropTypes.arrayOf(PropTypes.any).isRequired,
  selectedUids: PropTypes.arrayOf(PropTypes.string).isRequired,
  onClose: PropTypes.func.isRequired,
  onSaved: PropTypes.func.isRequired,
};

export default MyAppsConfig;
