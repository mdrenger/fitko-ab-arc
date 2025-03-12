module.exports = {
    sbSidebar: [
        'fit-sb/index',
        {
            type: 'category',
            label: 'FIT-SB-Leitfaden',
            link: {
                type: 'doc',
                id: 'fit-sb/processes/index',
            },
            items: [
                {
                    type: 'category',
                    label: 'Grundlegendes',
                    link: {
                        type: 'doc',
                        id: 'fit-sb/processes/basics/index',
                    },
                    items: [
                        'fit-sb/processes/basics/specials',
                        'fit-sb/processes/basics/basics_sidebar',
                        {
                            type: 'category',
                            label: 'Artefakte',
                            link: {
                                type: 'doc',
                                id: 'fit-sb/processes/basics/artefacts/index',
                            },
                            items: [
                                'fit-sb/processes/basics/artefacts/save', 
                                'fit-sb/processes/basics/artefacts/find',
                            ]
                        },
                        'fit-sb/processes/basics/openDesk/index',
                    ]
                },        
                {
                type: 'category',
                label: 'Für FIT-SB-Mitglieder',
                link: {
                    type: 'doc',
                    id: 'fit-sb/processes/members/index',
                },
                items: [
                    'fit-sb/processes/members/first_steps',
                    {
                        type: 'category',
                        label: 'FIT-SB-Sitzungen',
                        link: {
                            type: 'doc',
                            id: 'fit-sb/processes/members/meetings/index',
                        },
                        items: [
                            'fit-sb/processes/members/meetings/submit',
                            'fit-sb/processes/members/meetings/add', 
                            'fit-sb/processes/members/meetings/discuss',
                            'fit-sb/processes/members/meetings/working-packages', 
                        ]
                    },
                    /* 'fit-sb/processes/members/standards/index', */
                    /*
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
                    */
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
                    // 'fit-sb/processes/gs/incoming_requests',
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
                    },
                    'fit-sb/processes/gs/fit-standards',
    
                ]
            },
            {
                type: 'category',
                label: 'Anwendungsszenarien',
                link: {
                    type: 'doc',
                    id: 'fit-sb/processes/examples/index',
                },
                items: [
                    'fit-sb/processes/examples/info_sb-sitzung',
                    'fit-sb/processes/examples/info_themenfeld',
                ]
            },
            ]
        },
        'fit-sb/index_fit_standards',
        'fit-sb/glossary',
        'fit-sb/changelog',
    ],
}