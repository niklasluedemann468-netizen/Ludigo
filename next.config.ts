import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Include the original feed in these serverless functions; it is read only in previews.
  outputFileTracingIncludes:{
    '/api/accommodations':['./app/scripts/44063-83063-de_DE-CIV2_Campsites_with_availabilities_DE.csv.gz'],
    '/api/search':['./app/scripts/44063-83063-de_DE-CIV2_Campsites_with_availabilities_DE.csv.gz'],
    '/intern/partner':['./app/scripts/44063-83063-de_DE-CIV2_Campsites_with_availabilities_DE.csv.gz'],
  },
};

export default nextConfig;
