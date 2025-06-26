module.exports = {
    sbSidebar: [
        'fit-referenz/index',
        {
            type: 'category',
            label: 'Online Dokumentation Referenzarchitekturen',
            link: {
                type: 'doc',
                id: 'fit-referenz/online-dokumentation',
            },
            items: [
                'fit-referenz/online-dokumentation-referenzarchitekturen'
            ]
        },
 {
            type: 'category',
            label: 'Archimate Downloads',
            link: {
                type: 'doc',
                id: 'fit-referenz/archimate-downloads',
            },
            items: [
                {
                    type: 'category',
                    label: 'Referenzarchitektur Inanspruchnahme einer digitalen Verwaltungsleistung',
                    link: {
                        type: 'doc',
                        id: 'fit-referenz/referenzarchitektur-digitale-verwaltung',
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