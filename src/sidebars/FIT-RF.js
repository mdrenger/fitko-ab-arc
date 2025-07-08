module.exports = {
    sbSidebar: [
        'fit-referenz/index',
        {
            type: 'category',
            label: 'Elemente der Reterenzarchitektur',
            link: {
                type: 'doc',
                id: 'fit-referenz/index',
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
            type: 'doc',
            id: 'fit-referenz/weiterfuerende-links-informationen',      // Übersicht / Auswahl
            label: 'Weiterführende Links und Informationen',
       },
        {
            type: 'category',
            label: 'Online Dokumentation Referenzarchitektur',
            link: {
                type: 'doc',
                id: 'fit-referenz/index',
            },
            items: [
                {
            type: 'category',
            label: 'Inanspruchnahme einer digitalen Verwaltungsleistung',
            link: {
                type: 'doc',
                id: 'fit-referenz/index',
            },
            items: [
               'fit-referenz/archimate-downloads-digitale-verwaltung',   
               'fit-referenz/changelog-downloads-digitale-verwaltung',  
            ]
        },
            ]
        },
        'fit-referenz/download',
    ],
}