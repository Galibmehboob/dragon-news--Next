import LeftSideBar from "@/components/homepage/news/LeftSideBar";
import RightSideBar from "@/components/homepage/news/RightSideBar";
import Image from "next/image";

const allCategories = async () => {
  const res = await fetch('https://openapi.programming-hero.com/api/news/categories')
  const data = await res.json()

  return data.data;
}


export default async function Home() {

  const categories = await allCategories();

  console.log(categories.news_category);

  return (
    <div className="grid grid-cols-12 w-7xl mx-auto gap-3">
      <div className="text-lg  col-span-3 ">
        <LeftSideBar categories={categories} activeId={null}></LeftSideBar>
      </div>
      <div className="text-lg bg-purple-300 col-span-6">All News</div>
      <div className="text-lg col-span-3"><RightSideBar></RightSideBar></div>

    </div>
  );
}
