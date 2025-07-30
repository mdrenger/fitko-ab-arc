module.exports = {
  sbSidebar: [
    'fit-referenz/index',
    {
      type: 'category',
      label: 'Elemente der Referenzarchitektur',
      link: {
        type: 'doc',
        id: 'fit-referenz/elemente_refarc',
      },
      items: [
        'fit-referenz/sichten',
        'fit-referenz/wertstroeme',
        'fit-referenz/prozesse',
        'fit-referenz/architekturbausteine',
        'fit-referenz/loesungsbausteine',
      ]
    },
    {
      type: 'category',
      label: 'Dokumentation Referenzarchitekturen',
      link: {
        type: 'doc',
        id: 'fit-referenz/index_referenzarchitekturen',
      },
      items: [
        {
          type: 'category',
          label: 'Inanspruchnahme einer digitalen Verwaltungsleistung',
          link: {
            type: 'doc',
            id: 'fit-referenz/refarc_inanspruchnahme',
          },
          items: [
            'fit-referenz/archimate_inanspruchnahme',
            'fit-referenz/changelog_inanspruchnahme',
          ]
        },
      ]
    },
    {
      type: 'category',
      label: 'Video',
      link: {
        type: 'doc',
        id: 'fit-referenz/video',
      },
      items: [
        // Optional: Weitere Videos hier hinzufügen
      ]
    },
    {
      type: 'doc',
      id: 'fit-referenz/downloads',
      label: 'Dokumente zum Download',
    },
    {
      type: 'doc',
      id: 'fit-referenz/weiterfuerende_links',
      label: 'Weiterführende Links und Informationen',
    },
  ],
};
