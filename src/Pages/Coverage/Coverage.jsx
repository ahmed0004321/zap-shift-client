import React, { useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";

const Coverage = () => {
  const position = [23.685, 90.3563];
  const centers = useLoaderData();
  const mapRef = useRef(null);
  //   console.log(centers);
  const handleSearch = e => {
    e.preventDefault();
    const location = e.target.location.value;
    const district = centers.find(c => c.district.toLowerCase().includes(location.toLowerCase()));
    if(district){
        const coord = [district.latitude, district.longitude];
        //jodi district paw taile oi jaygay chole jaw
        mapRef.current.flyTo(coord, 14);
    }
  }
  return (
    <div className="max-w-7xl mx-auto p-8 bg-white">
      {/* Header Section */}
      <div className="pt-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          We are available in 64 districts
        </h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
          name='location'
            type="text"
            placeholder="Search here"
            className="flex-1 px-4 py-3 border-2 border-dotted border-gray-300 rounded-xl focus:outline-none focus:border-blue-400"
          />
          <button className="px-8 py-3 bg-primary text-gray-900 font-medium rounded-xl hover:bg-primary transition">
            Search
          </button>
        </form>

        {/* Divider */}
        <div className="border-t-2 border-dotted border-gray-300 my-6"></div>

        {/* Map Section */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            We deliver almost all over Bangladesh
          </h2>

          {/* Map Placeholder */}
          <div className="border-2 border-gray-300 rounded-xl bg-gray-50 overflow-hidden">
            <MapContainer
              center={position}
              zoom={8}
              scrollWheelZoom={true}
              className="h-[600px] w-full"
              ref={mapRef}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {centers.map((center, index) => (
                <Marker
                  key={index}
                  position={[center.latitude, center.longitude]}
                >
                  <Popup>
                    {center.district}, Region:{center.region}
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Coverage;
