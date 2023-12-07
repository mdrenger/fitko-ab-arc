module.exports = {
  defaultSidebar: [
    'intro',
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
    {
      type: 'category',
      label: 'Föderales IT-Architekturboard',
      link: {
        type: 'doc',
        id: 'fit-ab/index',
      },
      items: [
        'fit-ab/top',
      ]
    },
  ]
}
