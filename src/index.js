import MyAppsTemplate from './components/Blocks/Listing/MyAppsTemplate';
import './theme/_myapps.scss';

const applyConfig = (config) => {
  config.blocks.blocksConfig.listing.variations = [
    ...config.blocks.blocksConfig.listing.variations,
    {
      id: 'listingMyApps',
      title: 'My Apps',
      template: MyAppsTemplate,
    },
  ];

  return config;
};

export default applyConfig;
