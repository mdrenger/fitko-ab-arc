module.exports = {
  defaultSidebar: [
    {
      type: 'category',
      label: 'Vorgaben / Richtlinien',
      link: {
        type: 'doc',
        id: 'policies/index',
      },
      items: [
        'policies/eckpunkte-umsetzung-ozg',
        'policies/efa-mindestanforderungen',
        'policies/efa-mindestanforderungen-betrieb',
        'policies/foederale-it-architekturrichtlinien',
        'policies/informationssicherheitsleitlinie',
        'policies/ozg',
        'policies/servicestandard-ozg-umsetzung',
        'policies/verwaltungsabkommen-ozg'
      ]
    },
  ],
  abSidebar: [
    {
      type: 'category',
      label: 'Föderales IT-Architekturboard',
      link: {
        type: 'doc',
        id: 'fit-ab/index',
      },
      items: [
        'fit-ab/architectural-relevance',
        'fit-ab/top',
        'fit-ab/undertakings',
      ]
    },
  ],
  sbSidebar: [
    'fit-sb/index',
    {
        type: 'category',
        label: 'FIT-SB-Prozesse',
        link: {
            type: 'doc',
            id: 'fit-sb/processes/index',
        },
        items: [
        {
            type: 'category',
            label: 'Für FIT-SB-Mitglieder',
            link: {
                type: 'doc',
                id: 'fit-sb/processes/members/index',
            },
            items: [
                'fit-sb/processes/members/work_packages',
                {
                    type: 'category',
                    label: 'FIT-SB-Sitzungen',
                    link: {
                        type: 'doc',
                        id: 'fit-sb/processes/members/meetings/index',
                    },
                    items: [
                        'fit-sb/processes/members/meetings/submit', 
                        'fit-sb/processes/members/meetings/discuss', 
                        'fit-sb/processes/members/meetings/access-protocols'
                    ]
                },
                {
                    type: 'category',
                    label: 'Artefakte',
                    link: {
                        type: 'doc',
                        id: 'fit-sb/processes/members/artefacts/index',
                    },
                    items: [
                        'fit-sb/processes/members/artefacts/save', 
                        'fit-sb/processes/members/artefacts/find', 
                    ]
                },
                {
                    type: 'category',
                    label: 'FIT-Standards',
                    link: {
                        type: 'doc',
                        id: 'fit-sb/processes/members/standards/index',
                    },
                    items: [
                        'fit-sb/processes/members/standards/lifecycle',
                    ]
                },
            ]
        },
        {
            type: 'category',
            label: 'Für die FIT-SB-Geschäftsstelle',
            link: {
                type: 'doc',
                id: 'fit-sb/processes/gs/index',
            },
            items: [
                'fit-sb/processes/gs/incoming_requests',
                {
                    type: 'category',
                    label: 'FIT-SB-Sitzungen',
                    link: {
                        type: 'doc',
                        id: 'fit-sb/processes/gs/meetings/index',
                    },
                    items: [
                        'fit-sb/processes/gs/meetings/prepare', 
                        'fit-sb/processes/gs/meetings/conduct', 
                        'fit-sb/processes/gs/meetings/follow-up_work'
                    ]
                }
            ]
        },
        ]
    },
    {
        type: 'category',
        label: 'openDesk',
        link: {
            type: 'doc',
            id: 'fit-sb/openDesk/index',
        },
        items: [
            'fit-sb/openDesk/management', 
            'fit-sb/openDesk/productivity', 
        ]
    },
    'fit-sb/glossary',
    'fit-sb/changelog',
]

}

