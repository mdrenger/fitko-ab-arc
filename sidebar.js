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
    {
        type: 'category',
        label: 'Glossar',
        link: {
            type: 'doc',
            id: 'fit-sb/glossary',
        },
        items: [
            {
                "type": "link",
                "href": "glossaryglossar",
                "label": "Glossar"
            },
            {
                "type": "link",
                "href": "glossary#anforderungsmanagement",
                "label": "Anforderungsmanagement"
            },
            {
                "type": "link",
                "href": "glossary#aufgabenmanagement",
                "label": "Aufgabenmanagement"
            },
            {
                "type": "link",
                "href": "glossary#bedarfsmelder",
                "label": "Bedarfsmelder"
            },
            {
                "type": "link",
                "href": "glossary#bedarfstraeger",
                "label": "Bedarfsträger"
            },
            {
                "type": "link",
                "href": "glossary#bedarfsvertreter",
                "label": "Bedarfsvertreter"
            },
            {
                "type": "link",
                "href": "glossary#betreiber-eines-foederalen-it-standards",
                "label": "Betreiber eines Föderalen IT-Standards"
            },
            {
                "type": "link",
                "href": "glossary#betriebskonzept",
                "label": "Betriebskonzept"
            },
            {
                "type": "link",
                "href": "glossary#dms",
                "label": "DMS"
            },
            {
                "type": "link",
                "href": "glossary#definition-of-done",
                "label": "Definition of Done"
            },
            {
                "type": "link",
                "href": "glossary#defintion-of-ready",
                "label": "Defintion of Ready"
            },
            {
                "type": "link",
                "href": "glossary#dod",
                "label": "DoD"
            },
            {
                "type": "link",
                "href": "glossary#dor",
                "label": "DoR"
            },
            {
                "type": "link",
                "href": "glossary#docusaurus",
                "label": "Docusaurus"
            },
            {
                "type": "link",
                "href": "glossary#dokumentationsportal",
                "label": "Dokumentationsportal"
            },
            {
                "type": "link",
                "href": "glossary#dokumentenmanagement-system",
                "label": "Dokumentenmanagement-System"
            },
            {
                "type": "link",
                "href": "glossary#eam-tool",
                "label": "EAM-Tool"
            },
            {
                "type": "link",
                "href": "glossary#eu-cloud",
                "label": "EU-Cloud"
            },
            {
                "type": "link",
                "href": "glossary#enterprise-architecture-management-tool",
                "label": "Enterprise-Architecture-Management Tool"
            },
            {
                "type": "link",
                "href": "glossary#fit-ab",
                "label": "FIT-AB"
            },
            {
                "type": "link",
                "href": "glossary#fit-standard",
                "label": "FIT-Standard"
            },
            {
                "type": "link",
                "href": "glossary#fitko",
                "label": "FITKO"
            },
            {
                "type": "link",
                "href": "glossary#fitko-architekturmanagement-projekte-standards",
                "label": "FITKO Architekturmanagement-Projekte-Standards"
            },
            {
                "type": "link",
                "href": "glossary#fitko-architekturmanangement",
                "label": "FITKO Architekturmanangement"
            },
            {
                "type": "link",
                "href": "glossary#fitko-finanzmanagement",
                "label": "FITKO Finanzmanagement"
            },
            {
                "type": "link",
                "href": "glossary#fitko-portfolio-management",
                "label": "FITKO Portfolio-Management"
            },
            {
                "type": "link",
                "href": "glossary#fitko-projektmanagement",
                "label": "FITKO Projektmanagement"
            },
            {
                "type": "link",
                "href": "glossary#fitko-standardisierungsmanagement",
                "label": "FITKO Standardisierungsmanagement"
            },
            {
                "type": "link",
                "href": "glossary#fitko-am",
                "label": "FITKO-AM"
            },
            {
                "type": "link",
                "href": "glossary#fitko-aps",
                "label": "FITKO-APS"
            },
            {
                "type": "link",
                "href": "glossary#fitko-pm",
                "label": "FITKO-PM"
            },
            {
                "type": "link",
                "href": "glossary#fitko-ppm",
                "label": "FITKO-PPM"
            },
            {
                "type": "link",
                "href": "glossary#fitko-stdm",
                "label": "FITKO-STDM"
            },
            {
                "type": "link",
                "href": "glossary#foederale-it-kooperation",
                "label": "Föderale IT-Kooperation"
            },
            {
                "type": "link",
                "href": "glossary#foederale-it-standards",
                "label": "Föderale IT-Standards"
            },
            {
                "type": "link",
                "href": "glossary#foederales-entwicklungsportal",
                "label": "Föderales Entwicklungsportal"
            },
            {
                "type": "link",
                "href": "glossary#foederales-it-architekturboard",
                "label": "Föderales IT Architekturboard"
            },
            {
                "type": "link",
                "href": "glossary#foederales-it-architekturmanagement",
                "label": "Föderales IT-Architekturmanagement"
            },
            {
                "type": "link",
                "href": "glossary#it-architekturboard",
                "label": "IT-Architekturboard"
            },
            {
                "type": "link",
                "href": "glossary#it-plr",
                "label": "IT-PLR"
            },
            {
                "type": "link",
                "href": "glossary#it-planungsrat",
                "label": "IT-Planungsrat"
            },
            {
                "type": "link",
                "href": "glossary#it-staatsvertrag",
                "label": "IT-Staatsvertrag"
            },
            {
                "type": "link",
                "href": "glossary#informationsplattform",
                "label": "Informationsplattform"
            },
            {
                "type": "link",
                "href": "glossary#kommunikationsmanagement",
                "label": "Kommunikationsmanagement"
            },
            {
                "type": "link",
                "href": "glossary#lz-rollen",
                "label": "LZ-Rollen"
            },
            {
                "type": "link",
                "href": "glossary#lebenszyklus-eines-it-standards",
                "label": "Lebenszyklus eines IT-Standards"
            },
            {
                "type": "link",
                "href": "glossary#low-code-plattform",
                "label": "Low-Code Plattform"
            },
            {
                "type": "link",
                "href": "glossary#on-premise",
                "label": "On-Premise"
            },
            {
                "type": "link",
                "href": "glossary#ready-for-decommissioning",
                "label": "Ready for Decommissioning"
            },
            {
                "type": "link",
                "href": "glossary#ready-for-service",
                "label": "Ready for Service"
            },
            {
                "type": "link",
                "href": "glossary#rfd",
                "label": "RfD"
            },
            {
                "type": "link",
                "href": "glossary#rfs",
                "label": "RfS"
            },
            {
                "type": "link",
                "href": "glossary#rolle-einer-spezifischen-lebenszyklusphase-eines-fit-standards",
                "label": "Rolle einer spezifischen Lebenszyklusphase eines FIT-Standards"
            },
            {
                "type": "link",
                "href": "glossary#stdag",
                "label": "STDAG"
            },
            {
                "type": "link",
                "href": "glossary#stdag-prozess",
                "label": "STDAG-Prozess"
            },
            {
                "type": "link",
                "href": "glossary#stdb",
                "label": "STDB"
            },
            {
                "type": "link",
                "href": "glossary#semistrukturierte-daten",
                "label": "Semistrukturierte Daten"
            },
            {
                "type": "link",
                "href": "glossary#stakeholdermanagement",
                "label": "Stakeholdermanagement"
            },
            {
                "type": "link",
                "href": "glossary#standardisierungsagenda",
                "label": "Standardisierungsagenda"
            },
            {
                "type": "link",
                "href": "glossary#standardisierungsbedarf",
                "label": "Standardisierungsbedarf"
            },
            {
                "type": "link",
                "href": "glossary#standardisierungsboard",
                "label": "Standardisierungsboard"
            },
            {
                "type": "link",
                "href": "glossary#standards-community",
                "label": "Standards Community"
            },
            {
                "type": "link",
                "href": "glossary#strukturierte-daten",
                "label": "Strukturierte Daten"
            },
            {
                "type": "link",
                "href": "glossary#taskmanagement",
                "label": "Taskmanagement"
            },
            {
                "type": "link",
                "href": "glossary#transitionsplan",
                "label": "Transitionsplan"
            },
            {
                "type": "link",
                "href": "glossary#umsetzungsteam",
                "label": "Umsetzungsteam"
            },
            {
                "type": "link",
                "href": "glossary#unstrukturierte-daten",
                "label": "Unstrukturierte Daten"
            }
        ]
    },
 

    'fit-sb/changelog',
]

}

