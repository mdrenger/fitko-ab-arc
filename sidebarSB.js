module.exports = {
    defaultSidebar: [
        'index',
        {
            type: 'category',
            label: 'FIT-SB-Prozesse',
            items: [
            {
                type: 'category',
                label: 'Für FIT-SB-Mitglieder',
                items: [
                    'processes/members/work_packages',
                    {
                        type: 'category',
                        label: 'FIT-SB-Sitzungen',
                        items: [
                            'processes/members/meetings/submit', 
                            'processes/members/meetings/discuss', 
                            'processes/members/meetings/understand', 
                            'processes/members/meetings/access-protocols'
                        ]
                    }
                ]
            },
            {
                type: 'category',
                label: 'Für die FIT-SB-Geschäftsstelle',
                items: [
                    'processes/gs/incoming_requests',
                    {
                        type: 'category',
                        label: 'FIT-SB-Sitzungen',
                        items: [
                            'processes/gs/meetings/prepare', 
                            'processes/gs/meetings/conduct', 
                            'processes/gs/meetings/follow-up_work'
                        ]
                    }
                ]
            },
            ]
        },
        {
            type: 'category',
            label: 'openDesk',
            items: [
                'openDesk/desktop', 
                'openDesk/management', 
                'openDesk/productivity', 
            ]
        },
        'glossary',
        'changelog',
    ]
}
