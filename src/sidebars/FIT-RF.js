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
                'fit-referenz/Online-Dokumentation-Referenzarchitekturen'
            ]
        },
 {
            type: 'category',
            label: 'Archimate Downloads',
            link: {
                type: 'doc',
                id: 'fit-referenz/Archimate-downloads',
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