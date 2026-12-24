import MyAppsTemplate from './components/Blocks/Listing/MyAppsTemplate';
import MyAppsListingView from './components/Blocks/Listing/MyAppsListingView';
import MyAppsListingEdit from './components/Blocks/Listing/MyAppsListingEdit';

import './theme/_myapps.scss';

const applyConfig = (config) => {
  const listing = config.blocks.blocksConfig.listing;

  listing.view = MyAppsListingView;
  listing.edit = MyAppsListingEdit;

  listing.variations = [
    ...listing.variations,
    {
      id: 'listingMyApps',
      title: 'My Apps',
      template: MyAppsTemplate,
    },
  ];

  return config;
};

export default applyConfig;
