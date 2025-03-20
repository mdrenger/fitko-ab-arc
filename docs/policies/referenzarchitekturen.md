---
title: Referenzarchitekturen 2
hide_table_of_contents: true
---

import React, { useEffect } from 'react';

export default function ReferenzarchitekturenPage() {
  useEffect(() => {
    // Function to collapse the sidebar
    const collapseSidebar = () => {
      console.log('collapseSidebar()!')
      const sidebarToggle = document.querySelector('.theme-doc-sidebar-container:not([class*="docSidebarContainerHidden"]) button[class*="collapseSidebarButton"]');
      if (sidebarToggle) {
        console.log('Sidebar toggle found:', sidebarToggle);
        sidebarToggle.click();
      }
    };

    // Run immediately and on layout shifts (like iframes resizing)
    collapseSidebar();
    window.addEventListener('resize', collapseSidebar);

    // Cleanup event listener on unmount
    return () => window.removeEventListener('resize', collapseSidebar);
  }, []);

  return (
    <div>
      <iframe 
        src="../referenzarchitekturen/index.html" 
        width="100%" 
        height="1000px" 
        style={{ border: '0px #ffffff none' }} 
        name="myiFrame" 
        scrolling="no" 
        frameBorder="1" 
        marginHeight="0" 
        marginWidth="0" 
        allowFullScreen
      />
    </div>
  );
}


<ReferenzarchitekturenPage />