import { useRef, useEffect } from "react";
import Navbar from "./Navbar";
import { albumsData } from "../assets/frontend-assets/assets";
import { songsData } from "../assets/frontend-assets/assets";
import AlbumItem from "./AlbomItem";
import SongItem from "./SongItem";

const DisplayHome = () => {
  const albumsRef = useRef(null);
  const songsRef = useRef(null);

  const handleScroll = (ref, event) => {
    event.preventDefault();
    ref.current.scrollLeft += event.deltaY; // Scroll horizontally based on vertical wheel scroll
  };

  useEffect(() => {
    const albumsDiv = albumsRef.current;
    const songsDiv = songsRef.current;

    if (albumsDiv) {
      albumsDiv.addEventListener("wheel", (event) =>
        handleScroll(albumsRef, event)
      );
    }

    if (songsDiv) {
      songsDiv.addEventListener("wheel", (event) =>
        handleScroll(songsRef, event)
      );
    }

    // Cleanup
    return () => {
      if (albumsDiv) {
        albumsDiv.removeEventListener("wheel", (event) =>
          handleScroll(albumsRef, event)
        );
      }
      if (songsDiv) {
        songsDiv.removeEventListener("wheel", (event) =>
          handleScroll(songsRef, event)
        );
      }
    };
  }, []);

  return (
    <>
      <Navbar />
      <div className="mb-4">
        <h1 className="my-4 font-bold text-2xl">Featured Charts</h1>
        <div className="flex overflow-auto" ref={albumsRef}>
          {albumsData.map((item, index) => {
            return (
              <AlbumItem
                key={index}
                name={item.name}
                desc={item.desc}
                id={item.id}
                image={item.image}
              />
            );
          })}
        </div>
      </div>
      <div className="mb-4">
        <h1 className="my-4 font-bold text-2xl">Today's Biggest Hits</h1>
        <div className="flex overflow-auto" ref={songsRef}>
          {songsData.map((item, index) => {
            return (
              <SongItem
                key={index}
                name={item.name}
                desc={item.desc}
                id={item.id}
                image={item.image}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

export default DisplayHome;
