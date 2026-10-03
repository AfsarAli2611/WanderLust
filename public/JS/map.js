   {/* let mapToken = mapToken;
    console.log(mapToken); */}
    mapboxgl.accessToken = mapToken;

    const map = new mapboxgl.Map({
        container: 'map', // container ID
        style: "mapbox://styles/mapbox/streets-v12",
        center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 6 // starting zoom       
    });
 


// console.log("Listing:", listing);
// console.log("Coordinates:", listing.geometry.coordinates);

const marker = new mapboxgl.Marker({ color: 'red'})
.setLngLat(listing.geometry.coordinates)   /// ye vale vo coordinates hone chahiye jo store hai  Listing.geometry.coordinates
.setPopup(new mapboxgl.Popup({ offset: 25 })
.setHTML(`<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`))
.addTo(map);  ///// ab in coordinates ko hum direct js file me store nhi kr skte so we store into ejs file