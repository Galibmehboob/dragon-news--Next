import Link from 'next/link';
import React from 'react';

const LeftSideBar = ({ categories, activeId }) => {
    return (
        <div>
            All Categories

            <ul className="flex flex-col gap-2 mt-3">
                {
                    categories.news_category.map(category => <li key={category.category_id} className={`${activeId === category.category_id ? "bg-slate-300" : ""} text-lg rounded-lg font-bold text-center`}>
                        <Link href={`/title/${category.category_id} `} className=' block  p-2'> {category.category_name}
                        </Link>
                    </li>)

                }
            </ul>

        </div>
    );
};

export default LeftSideBar;