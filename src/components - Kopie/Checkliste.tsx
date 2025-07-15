import React, {useState} from 'react';
import '../../../docs/src/css/additional/custom.css';
import useBaseUrl from '@docusaurus/useBaseUrl';
//import StatusIndicator from './status_indicator'
// @ts-ignore

// insert <Icon className={'Akkordeon__video_top'} name={expanded ? 'caret-down' : 'caret-right'} />
// to add again icon

type ChecklisteProps = {
    title: string,
    link: string
}

export default function Checkliste({ title, link}: ChecklisteProps) {
    return (

        <div className='Checkliste_container'>
            <div>
                <a href={useBaseUrl(link)}>

                    <img src={useBaseUrl('/icons/Check-Box.png')} style={{width: '53px', height: '53px'}}
                         alt='Icon'/>

                </a>

            </div>
            <div style={{width: '20px'}}>

            </div>
            <div>
                <a href={useBaseUrl(link)}>

                    {title}
                </a>

            </div>

        </div>


    )
}
