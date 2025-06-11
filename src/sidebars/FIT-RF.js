module.exports = {
    sbSidebar: [
        'fit-referenz/index',
        
        {
            type: 'category',
            label: 'Online Dokumentation Referenzarchitekturen',
            link: {
                type: 'doc',
                id: 'fit-referenz/Online-Dokumentation',
            },
            items: [
                {
                    type: 'category',
                    label: 'Referenzarchitektur Inanspruchnahme einer digitalen Verwaltungsleistung',
                    link: {
                        type: 'doc',
                        id: 'fit-referenz/RefeenzarchitekturIV',
                    },
                },        

            ]
        },
 {
            type: 'category',
            label: 'Archimate Downloads',
            link: {
                type: 'doc',
                id: 'fit-sb/processes/index',
            },
            items: [
                {
                    type: 'category',
                    label: 'Referenzarchitektur Inanspruchnahme einer digitalen Verwaltungsleistung',
                    link: {
                        type: 'doc',
                        id: 'fit-sb/processes/basics/index',
                    },
                    items: [
                        'fit-referenz/changelog',
                    ]
                },        
            ]
        },
        'fit-referenz/download',
    ],
}