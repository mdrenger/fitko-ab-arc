module.exports = {
    sbSidebar: [
        'fit-referenz/index',
        {
            type: 'category',
            label: 'Elemente der Referenzarchitektur',
            link: {
                type: 'doc',
                id: 'fit-referenz/elemente-referenzarchitektur',
            },
            items: [
               'fit-referenz/sichten',   
               'fit-referenz/wertstroeme', 
               'fit-referenz/prozesse',
               'fit-referenz/archtekturbausteine',  
               'fit-referenz/loesungsbausteine',     
            ]
        },
        {
            type: 'category',
            label: 'Dokumentation Referenzarchitektur',
            link: {
                type: 'doc',
                id: 'fit-referenz/online-dokumentation',
            },
            items: [
                {
                    type: 'category',
                    label: 'Inanspruchnahme einer digitalen Verwaltungsleistung',
                    link: {
                        type: 'doc',
                        id: 'fit-referenz/referenzarchitektur-digitale-verwaltung',
                    },
                    items: [
                        'fit-referenz/archimate-downloads-digitale-verwaltung',   
                        'fit-referenz/changelog-downloads-digitale-verwaltung',  
                    ]
                },
            ]
        },
        {
            type: 'category',
            label: 'Videos',
            link: {
                type: 'doc',
                id: 'fit-referenz/videos',
            },
            items: [
               'fit-referenz/video'     
            ]
        },
        'fit-referenz/archimate-downloads',
        {
            type: 'doc',
            id: 'fit-referenz/weiterfuerende-links-informationen',
            label: 'Weiterführende Links und Informationen',
        },
    ],
}
