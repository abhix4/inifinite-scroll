'use client'
import { useEffect, useRef, useState } from "react";


export default function Home() {
  const [limit, setLimit] = useState(0); // storing current page number
  const [hasMore, setHasMore] = useState(false); // storing prev page number
  const [productList, setProductList] = useState<any[]>([]); // storing list
  const [wasLastList, setWasLastList] = useState(false); // setting a flag to know the last list
  const sentinelRef = useRef<HTMLDivElement>(null)

   
  

    useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `https://dummyjson.com/products?limit=10&skip=${limit}&select=title,price`,
      ).then(res => res.json());
    //   if (!response.data.data.length) {
    //     setWasLastList(true);
    //     return;
    //   }

      console.log(response)
      setProductList(prev => [...prev, ...response.products])
      setHasMore(true)
    //   setPrevPage(currPage);
    //   setUserList([...userList, ...response.data.data]);
    // };
    // if (!wasLastList && prevPage !== currPage) {
    //   fetchData();
    // }
   
    }
     fetchData()
  }, [limit]);


  useEffect(() => {
    if (!hasMore ) return;

    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0];
        console.log("intersection", first.isIntersecting, first.intersectionRatio); 
        if (first.isIntersecting) {
          // Load next page
          setLimit((prev) => prev + 10);
        }
      },
      {
        root: null, // viewport
        rootMargin: "0px 0px 200px 0px",
        threshold: 0, // trigger when fully visible; you can use 0.5, etc.
      }
    );

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  },[hasMore])

  return (
   <div className="w-96 mx-auto">
    <div className="my-8 text-center">
      Products
    </div>
    <div className="flex flex-col gap-2">
      {
        productList?.map((prod) => <div key={prod.title} className="border rounded-md p-8">{prod.title}</div>)
      }
    </div>
      {!hasMore && <p style={{ textAlign: "center" }}>No more items</p>}

    <div ref={sentinelRef} style={{ height: 1 }} />
   </div>
  );
}
