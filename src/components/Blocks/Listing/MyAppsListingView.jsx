import React from 'react';
import { useDispatch, useSelector } from 'react-redux';

import DefaultListingView from '@plone/volto/components/manage/Blocks/Listing/View';
import { getQueryStringResults } from '@plone/volto/actions/querystringsearch/querystringsearch';
import { getBaseUrl } from '@plone/volto/helpers/Url/Url';

import MyAppsTemplate from './MyAppsTemplate';
import useDeepCompareEffect from 'use-deep-compare-effect';
import config from '@plone/volto/registry';
import { useLocation } from 'react-router-dom';

const MyAppsListingView = (props) => {
  const { data = {}, block, pathname, path } = props;
  const dispatch = useDispatch();
  const location = useLocation();

  const querystring = data.querystring || data;
  const batchSize =
    Number(querystring.b_size) || config.settings.defaultPageSize;
  const subrequestID = `myapps-${block}`;

  const results = useSelector(
    (state) => state.querystringsearch.subrequests[subrequestID],
  );

  useDeepCompareEffect(() => {
    if (data.variation !== 'listingMyApps') {
      return;
    }

    const query = {
      ...querystring,
      b_size: 1000,
      metadata_fields: '_all',
    };

    delete query.limit;

    dispatch(
      getQueryStringResults(
        getBaseUrl(path || pathname || location.pathname),
        query,
        subrequestID,
      ),
    );
  }, [
    dispatch,
    data.variation,
    path,
    pathname,
    location.pathname,
    subrequestID,
    querystring,
  ]);

  if (data.variation !== 'listingMyApps') {
    return <DefaultListingView {...props} />;
  }

  if (results?.error) {
    return <div>Unable to load applications.</div>;
  }

  if (!results?.loaded) {
    return <div>Loading applications...</div>;
  }

  return (
    <div className="block listing listingMyApps">
      <MyAppsTemplate
        items={results.items}
        isEditMode={props.isEditMode || false}
        batchSize={batchSize}
      />
    </div>
  );
};

export default MyAppsListingView;
