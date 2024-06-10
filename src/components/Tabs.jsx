import React from 'react';
import { Tabs as ReactTabs, TabList as ReactTabList, Tab as ReactTab, TabPanel as ReactTabPanel } from 'react-tabs';

const Tabs = ({ children, ...props }) => <ReactTabs {...props}>{children}</ReactTabs>;
const TabList = ({ children, ...props }) => <ReactTabList {...props}>{children}</ReactTabList>;
const Tab = ({ children, ...props }) => <ReactTab {...props}>{children}</ReactTab>;
const TabPanel = ({ children, ...props }) => <ReactTabPanel {...props}>{children}</ReactTabPanel>;

export { Tabs, TabList, Tab, TabPanel };
