module.exports = {
  abSidebar: [
    {
      type: 'category',
      label: 'Föderales IT-Architekturboard',
      link: {
        type: 'doc',
        id: 'fit-ab/index',
      },
      items: [
        {
            type: 'category',
            label: 'Rahmenbedingungen',
            link: {
              type: 'doc',
              id: 'fit-ab/rahmenbedingungen/index',
            },
            items: [
                'fit-ab/rahmenbedingungen/handlungsrahmen', 
                'fit-ab/rahmenbedingungen/aufgabenundarbeitsformate',
                'fit-ab/rahmenbedingungen/sitzungsformate',
                'fit-ab/rahmenbedingungen/zusammensetzung'
            ]
        },
        {
            type: 'category',
            label: 'Sitzungen',
            link: {
              type: 'doc',
              id: 'fit-ab/sitzungen/index',
            },
            items: [
            ]
        },
        'fit-ab/beschluesse',
        'fit-ab/architectural-relevance',
        'fit-ab/top',
        'fit-ab/undertakings',
      ]
    },
  ],
}