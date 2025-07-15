import React, {useState} from 'react';
import '../../../docs/src/css/additional/custom.css';
import { IconCaretDownFilled, IconCaretRightFilled } from '@tabler/icons-react'
//import StatusIndicator from './status_indicator'
// @ts-ignore
import IconVerwaltungsSystem from '../../static/icons/Verwaltungssysteme.png';

type AkkordeonProps = {
    children: any,
    headline: string,
    isExpanded?: boolean,
    onHeadlineClick?: any
}

export default function AkkordeonVerwaltungssysteme({children, headline, isExpanded, onHeadlineClick}: AkkordeonProps) {
    const [expanded, setExpanded] = useState(isExpanded);
    return (
        <div>
            <div className='Akkordeon-header w-full'>
                <div className='Akkordeon_Video_container'>
                    <div className="AkkoreonVideo_float">
                        <button
                            onClick={() => setExpanded(!expanded)}
                            type="button"
                        >
                            <img alt="Video-Icon" src={IconVerwaltungsSystem} style={{width:'53px', height:'53px'}}/>
                            {expanded ? <IconCaretDownFilled className='mb-4 mx-2' /> : <IconCaretRightFilled  className='mb-4 mx-2' />}
                        </button>


                    </div>

                    <div className='font-semibold cursor-pointer Akkordeon__video_headline'
                         onClick={onHeadlineClick ? onHeadlineClick : () => setExpanded(!expanded)}>
                        <div>
                             &nbsp;  {headline}
                        </div>
                    </div>
                </div>
            </div>
            <div className={` ${expanded ? 'Akkordeon-children-visible' : 'Akkordeon-children-hidden'} mb-4`}>
                {children}
            </div>
        </div>
    )
}
