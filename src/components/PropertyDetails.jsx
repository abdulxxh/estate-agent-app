import React from 'react';
import { useParams } from 'react-router-dom';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';
import propertiesData from '../data/properties.json';

function PropertyDetails() {
  // Get property ID from URL
  const { id } = useParams();

  // Find property by ID
  const property = propertiesData.properties.find(
    (p) => p.id === parseInt(id)
  );

  // If property does not exist
  if (!property) {
    return (
      <div className="text-center text-red-500 text-xl mt-10">
        Property not found
      </div>
    );
  }

  // Prepare images for gallery
  const images = property.images.map((image) => ({
    original: image,
    thumbnail: image,
  }));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Property Title */}
      <h1 className="text-4xl font-bold text-gray-800 mb-6">
        {property.title}
      </h1>

      {/* Image Gallery Section */}
      <div className="mb-10 rounded-xl overflow-hidden shadow-lg">
        <ImageGallery
          items={images}
          showPlayButton={false}
          showFullscreenButton={true}
          showNav={true}
          showThumbnails={true}
        />
      </div>

      {/* Tabs Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <Tabs>
          {/* Tab Headers */}
          <TabList className="flex gap-6 border-b mb-6 text-lg font-semibold">
            <Tab className="cursor-pointer pb-2 focus:outline-none">
              Description
            </Tab>
            <Tab className="cursor-pointer pb-2 focus:outline-none">
              Floor Plan
            </Tab>
          </TabList>

          {/* DESCRIPTION TAB */}
          <TabPanel>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left: Property Info */}
              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Property Information
                </h2>

                <div className="space-y-2 text-gray-700">
                  <p>
                    <span className="font-medium">Type:</span> {property.type}
                  </p>
                  <p>
                    <span className="font-medium">Price:</span> Rs.{' '}
                    {property.price.toLocaleString()}
                  </p>
                  <p>
                    <span className="font-medium">Bedrooms:</span>{' '}
                    {property.bedrooms}
                  </p>
                  <p>
                    <span className="font-medium">Postcode:</span>{' '}
                    {property.postcode}
                  </p>
                  <p>
                    <span className="font-medium">Date Added:</span>{' '}
                    {new Date(property.dateAdded).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Right: Description */}
              <div>
                <h2 className="text-2xl font-semibold mb-4">
                  Description
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {property.longDescription}
                </p>
              </div>
            </div>
          </TabPanel>

          {/* FLOOR PLAN TAB */}
          <TabPanel>
            <div>
              <h2 className="text-2xl font-semibold mb-6">
                Floor Plan
              </h2>
              <div className="flex justify-center">
                <img
                  src={property.floorPlan}
                  alt="Floor Plan"
                  className="rounded-lg shadow-md max-w-full"
                />
              </div>
            </div>
          </TabPanel>
        </Tabs>
      </div>
    </div>
  );
}

export default PropertyDetails;
