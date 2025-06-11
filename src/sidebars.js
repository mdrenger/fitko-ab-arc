const policiesSidebar = require('./sidebars/policies');
const abSidebar = require('./sidebars/FIT-AB');
const sbSidebar = require('./sidebars/FIT-SB');
const RFidebar = require('./sidebars/FIT-RF');
module.exports = {
  ...policiesSidebar,
  ...abSidebar,
  ...sbSidebar,
  ...RFidebar
};