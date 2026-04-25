import React from 'react';
import Marquee from 'react-fast-marquee';


const news = [
    {
        "id": 1,
        "title": "Authorities responding to a rapidly developing situation in the city center"
    },

    {
        "id": 2,
        "title": "Major tech company announces unexpected product update"
    },

    {
        "id": 3,
        "title": "International leaders hold emergency meeting"
    },

    {
        "id": 4,
        "title": "Hospitals placed on high alert after surge in cases"
    },

    {
        "id": 5,
        "title": "Stock markets fluctuate after economic data release"
    },

    {
        "id": 6,
        "title": "Severe weather warning issued for multiple regions"
    },

    {
        "id": 7,
        "title": "Police investigate high-profile case"
    },

    {
        "id": 8,
        "title": "Exam schedule changes announced"
    }

];

const BreakingNews = () => {
    return (
        <div className='  flex justify-between gap-4 items-center bg-gray-200 p-2 w-7xl mx-auto'>
            <button className='btn bg-red-400 text-white'>Latest News</button>
            <Marquee pauseOnHover={true}>

                {
                    news.map(news => <span key={news.id}> {news.title}</span>)
                }

            </Marquee>
        </div>
    );
};

export default BreakingNews;