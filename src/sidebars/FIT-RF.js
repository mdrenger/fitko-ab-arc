module.exports = {
  sbSidebar: [
    'fit-referenz/index',
    {
      type: 'category',
      label: 'Elemente der Referenzarchitektur',
      link: {
        type: 'doc',
        id: 'fit-referenz/elemente_refarc/index_elemente_refarc',
      },
      items: [
        'fit-referenz/elemente_refarc/sichten',
        'fit-referenz/elemente_refarc/wertstroeme',
        'fit-referenz/elemente_refarc/prozesse',
        'fit-referenz/elemente_refarc/architekturbausteine',
        'fit-referenz/elemente_refarc/loesungsbausteine',
      ]
    },
    {
      type: 'category',
      label: 'Dokumentation Referenzarchitekturen',
      link: {
        type: 'doc',
        id: 'fit-referenz/dokumentation_refarc/index_referenzarchitekturen',
      },
      items: [
        {
          type: 'category',
          label: 'Inanspruchnahme einer digitalen Verwaltungsleistung',
          link: {
            type: 'doc',
            id: 'fit-referenz/dokumentation_refarc/inanspruchnahme/refarc_inanspruchnahme',
          },
          items: [
            'fit-referenz/dokumentation_refarc/inanspruchnahme/archimate_inanspruchnahme',
            'fit-referenz/dokumentation_refarc/inanspruchnahme/changelog_inanspruchnahme',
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
