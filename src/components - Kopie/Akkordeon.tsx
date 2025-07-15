import React, {useState} from 'react';
import '../../../docs/src/css/additional/custom.css';
import { IconCaretDownFilled, IconCaretRightFilled } from '@tabler/icons-react'
//import StatusIndicator from './status_indicator'

type AkkordeonProps = {
    children: any,
    headline: string,
    isExpanded?: boolean,
    onHeadlineClick?: any
}

export default function Akkordeon({children, headline, isExpanded, onHeadlineClick}: AkkordeonProps) {
    const [expanded, setExpanded] = useState(isExpanded);
    return (
        <div>
                <div className='Akkordeon-header w-full'>
                    <div className='Akkordeon_container'>
                        <div className='Akkordeon_float_left Akkordeon__margin_right'>
                            <button
                                onClick={() => setExpanded(!expanded)}
                                type="button"
                            >
                                {expanded ? <IconCaretDownFilled /> : <IconCaretRightFilled />}
                            </button>
                        </div>
                        <div className='font-semibold cursor-pointer Akkordeon__video_headline'
                             onClick={onHeadlineClick ? onHeadlineClick : () => setExpanded(!expanded)}>
                            {headline}
                        </div>
                    </div>
                </div>
            <div className={` ${expanded ? 'Akkordeon-children-visible' : 'Akkordeon-children-hidden'} mb-4`}>
                {children}
            </div>
    </div>

)
}
