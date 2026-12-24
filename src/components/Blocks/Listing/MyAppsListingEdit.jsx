import React from 'react';

import DefaultListingEdit from '@plone/volto/components/manage/Blocks/Listing/Edit';
import SidebarPortal from '@plone/volto/components/manage/Sidebar/SidebarPortal';
import ListingData from '@plone/volto/components/manage/Blocks/Listing/ListingData';

import MyAppsListingView from './MyAppsListingView';

const MyAppsListingEdit = (props) => {
  if (props.data?.variation !== 'listingMyApps') {
    return <DefaultListingEdit {...props} />;
  }

  const { block, selected, data, onChangeBlock } = props;

  return (
    <>
      <MyAppsListingView {...props} isEditMode />
      <SidebarPortal selected={selected}>
        <ListingData
          key={block}
          {...props}
          data={data}
          block={block}
          onChangeBlock={onChangeBlock}
        />
      </SidebarPortal>
    </>
  );
};

export default MyAppsListingEdit;
